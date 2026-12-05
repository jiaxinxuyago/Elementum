// ─────────────────────────────────────────────────────────────────────────────
// INFRA · Web Push client (INF_01 §4.4)
// ─────────────────────────────────────────────────────────────────────────────
// enablePush(): permission → pushManager.subscribe(VAPID) → register with the
// push worker (stores endpoint + preferred UTC send hour; user id if signed in).
// disablePush(): unsubscribe locally + delete the server row.
// syncPushSchedule(): Your Almanac's codes for the next five weeks (P1 A); the
// worker ignores them until the owner turns ALMANAC_PUSH on.
// All functions no-op gracefully where Web Push is unsupported (e.g. iOS Safari
// in the browser tab — install-to-home-screen is required there, INF_01 §4.4).
// ─────────────────────────────────────────────────────────────────────────────
import siteConfig from '../../site.config.json';
import { track } from './analytics.js';

const WORKER = siteConfig.pushWorkerUrl;
const VAPID = siteConfig.vapidPublicKey;

export function pushSupported() {
  return typeof window !== 'undefined'
    && 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
}

// pushManager.subscribe wants the VAPID key as a Uint8Array.
function vapidKeyBytes() {
  const pad = '='.repeat((4 - (VAPID.length % 4)) % 4);
  const raw = atob((VAPID + pad).replace(/-/g, '+').replace(/_/g, '/'));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

// The user picks a LOCAL send time (onboarding step 7 / Profile); the cron
// matches on UTC hours, so convert using the device's current offset. In a
// zone off the whole hour (India, Nepal) the hour is taken down, so the
// reminder comes up to 45 minutes early and never late (CR-1 m, C-L2).
export function localHourToUtc(localHour) {
  const utcMinutes = localHour * 60 + new Date().getTimezoneOffset();
  return ((Math.floor(utcMinutes / 60) % 24) + 24) % 24;
}

// The chosen local hour, kept on the device so a summer time change can move
// the UTC hour with it (resyncPushHour). Times only, no birth data.
const PUSH_PREF_KEY = 'elementum_push_pref_v1';
const readPref = () => { try { return JSON.parse(localStorage.getItem(PUSH_PREF_KEY) || 'null'); } catch { return null; } };
const writePref = (p) => { try { if (p) localStorage.setItem(PUSH_PREF_KEY, JSON.stringify(p)); else localStorage.removeItem(PUSH_PREF_KEY); } catch { /* storage off */ } };

// serviceWorker.ready never resolves where no SW registers (e.g. vite dev
// mode) — race it against a timeout so callers always settle.
function swReady(ms = 8000) {
  return Promise.race([
    navigator.serviceWorker.ready,
    new Promise((_, rej) => setTimeout(() => rej(new Error('sw timeout')), ms)),
  ]);
}

export async function getPushSubscription() {
  if (!pushSupported()) return null;
  try {
    const reg = await swReady(3000);
    return await reg.pushManager.getSubscription();
  } catch { return null; }
}

// → 'enabled' | 'denied' | 'unsupported' | 'error'
export async function enablePush(localHour = 8, userId = null) {
  if (!pushSupported()) return 'unsupported';
  try {
    const permission = await Notification.requestPermission();
    if (permission !== 'granted') return 'denied';
    const reg = await swReady();
    const sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: vapidKeyBytes(),
    });
    const res = await fetch(`${WORKER}/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscription: sub.toJSON(), utcHour: localHourToUtc(localHour), userId }),
    });
    if (res.ok) { track('push_opt_in'); writePref({ localHour, utcHour: localHourToUtc(localHour), userId }); }
    return res.ok ? 'enabled' : 'error';
  } catch (err) {
    console.warn('[push] enable failed:', err);
    return 'error';
  }
}

// Ask the worker to send THIS device today's message right now (self-test /
// "send me a preview"). Only works for the device's own subscription.
export async function sendPreview() {
  const sub = await getPushSubscription();
  if (!sub) return false;
  try {
    const res = await fetch(`${WORKER}/send-now`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint: sub.endpoint }),
    });
    const j = await res.json().catch(() => ({}));
    return res.ok && j.pushServiceStatus >= 200 && j.pushServiceStatus < 300;
  } catch { return false; }
}

// On app open: when the device's clock has moved (summer time, travel) since
// the reminder was set, send the same subscription with the new UTC hour, so
// the reminder stays at the hour the reader chose. A reminder set before
// 2026-12-05 has no stored hour and is left as it is.
export async function resyncPushHour() {
  const pref = readPref();
  if (!pref || !Number.isInteger(pref.localHour)) return false;
  const utcHour = localHourToUtc(pref.localHour);
  if (utcHour === pref.utcHour) return false;
  const sub = await getPushSubscription();
  if (!sub) { writePref(null); return false; }
  try {
    const res = await fetch(`${WORKER}/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscription: sub.toJSON(), utcHour, userId: pref.userId || null }),
    });
    if (res.ok) writePref({ ...pref, utcHour });
    return res.ok;
  } catch { return false; }
}

export async function disablePush() {
  writePref(null);
  const sub = await getPushSubscription();
  if (!sub) return true;
  const endpoint = sub.endpoint;
  try { await sub.unsubscribe(); } catch { /* continue — still delete server-side */ }
  try {
    await fetch(`${WORKER}/unsubscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint }),
    });
  } catch { /* row prunes automatically on next failed send */ }
  return true;
}

// Your Almanac (EVT-1): post the next five weeks of marked days as dates and
// codes, never birth data. The worker answers { disabled: true } until the
// owner applies migration 0004 and sets ALMANAC_PUSH = '1'.
export async function syncPushSchedule(schedule) {
  const sub = await getPushSubscription();
  if (!sub || !Array.isArray(schedule) || !schedule.length) return false;
  try {
    const res = await fetch(`${WORKER}/schedule`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ endpoint: sub.endpoint, schedule: schedule.map(({ date, code }) => ({ date, code })), tzOffset: -new Date().getTimezoneOffset() }),
    });
    const j = await res.json().catch(() => ({}));
    return res.ok && !!j.ok;
  } catch { return false; }
}
