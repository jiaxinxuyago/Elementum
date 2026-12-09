// ===================================================================
// SCREEN 1 — WELCOME (DES_04 §6, Ink & Pigment v2)
// Ported verbatim from Design/flow/welcome.jsx in the v2 bundle.
// Aged silk ground with two keyed ink-wash layers (distant ridges above,
// island cluster below). No central glyph or masthead — the Reveal mark
// is withheld until §9. ELEMENTUM wordmark IS the identity mark here.
// ===================================================================

import { useEffect, useState } from 'react';
import { DP1 } from '../../designPass.js';
import { INK, INK_SOFT, SILK, BRONZE_DARK, StatusBar } from '../../styles/tokens.jsx';
import { useAuth } from '../../store/authContext.jsx';
import { useChart } from '../../store/chartContext.jsx';
import AuthModal from '../dashboard/AuthModal.jsx';
import { unit } from '../../content/readingContentEager.js';

// `onEnterApp` — returning account with a chart already on this device →
// Loading → the reading catalogue (owner ruling 2026-09-10: no onboarding, no
// Today detour). `onContinue` — into onboarding (new chart / new device).
// The ten plates: the picture of a stem (its pinyin and element) and the stem whose archetype name is drawn under it.
// The names (STEM.archetype_name) are read from the early slice of the content file (B26 R5, 9 December 2026): this
// screen loads first and never imports the whole file.
const WELCOME_PLATES = [['jia', 'wood', '甲'], ['yi', 'wood', '乙'], ['bing', 'fire', '丙'], ['ding', 'fire', '丁'], ['wu', 'earth', '戊'], ['ji', 'earth', '己'], ['geng', 'metal', '庚'], ['xin', 'metal', '辛'], ['ren', 'water', '壬'], ['gui', 'water', '癸']].map(([py, el, stem]) => [py, el, unit('STEM.archetype_name', stem)]);
function WelcomePlates() {
  const [i, setI] = useState(0);
  const still = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  useEffect(() => {
    if (still) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % WELCOME_PLATES.length), 1900);
    return () => clearInterval(id);
  }, [still]);
  return (
    <div className="welcome-tagline" aria-hidden="true" style={{ position: 'absolute', top: '15%', left: 0, right: 0, zIndex: 5, height: 240, pointerEvents: 'none' }}>
      {WELCOME_PLATES.map(([py, el, name], k) => (
        <div key={py} style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, opacity: k === i ? 1 : 0, transform: k === i ? 'scale(1)' : 'scale(0.96)', transition: 'opacity 900ms ease, transform 900ms ease' }}>
          <img src={`/concept-arts/stems/proc/${py}-${el}.png`} alt="" style={{ width: 'min(190px, 23vh)', height: 'min(190px, 23vh)', objectFit: 'contain', mixBlendMode: 'multiply' }} />
          <span style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontSize: 21, fontWeight: 600, color: INK, letterSpacing: 0.3 }}>{name}</span>
        </div>
      ))}
    </div>
  );
}

export default function WelcomeScreen({ onContinue, onEnterApp }) {
  const { user } = useAuth();
  const { chart } = useChart();
  const [authOpen, setAuthOpen] = useState(false);

  // Post-sign-in routing: the account restores unlocks, but birth data lives
  // on-device (INF_01 §3) — so a chart here means "welcome home" (Loading →
  // catalogue, onboarding skipped), and a fresh device means the chart is
  // redrawn through onboarding (unlocks intact). App.jsx's ReturningUserGate
  // takes the same path automatically on a cold open with a live session.
  const proceedSignedIn = () => (chart ? (onEnterApp || onContinue) : onContinue)();
  // APP-ANON (owner A, 2026-12-04): a reader with a chart on this device and no
  // account had only "Discover Yours" (all seven steps again) or sign in. For
  // them the main button opens the reading, and a new chart is the quiet link.
  const returning = !!chart && !user && !!onEnterApp;

  return (
    <div
      style={{
        background: SILK,
        color: INK,
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
      }}
    >
      {/* Staggered entrance animations — wordmark fades up first,
          italic tagline next, then CTA + secondary pill */}
      <style>{`
        @keyframes welcomeFadeUp {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .welcome-wordmark {
          opacity: 0;
          animation: welcomeFadeUp 800ms cubic-bezier(0.22, 1, 0.36, 1) 400ms forwards;
        }
        .welcome-tagline {
          opacity: 0;
          animation: welcomeFadeUp 800ms cubic-bezier(0.22, 1, 0.36, 1) 800ms forwards;
        }
        .welcome-cta {
          opacity: 0;
          animation: welcomeFadeUp 800ms cubic-bezier(0.22, 1, 0.36, 1) 1200ms forwards;
        }
      `}</style>

      {/* Full-frame painted background — sets the ceremonial tone before
          the user begins. (Replaces the prior SilkPaper + WelcomeInkScene
          composite; the painted PNG already includes the silk paper base.) */}
      <img
        src="/backgrounds/bg-reveal-04-mist-veil.png"
        alt=""
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <StatusBar tint={INK} />

      {/* No masthead mark — silk, mountains, and the wordmark speak.
          The Reveal glyph is withheld until §9. */}

      {/* Pre-Beta P1 (owner DP-OB2 B, 2026-11-29): the ten Day Masters shown one at a time, each
          plate cross-fading into the next with its name. One large plate, not a ring, so it does
          not read as the loading screen. The plates are the stems' own; nothing is redrawn. */}
      {DP1 ? <WelcomePlates /> : null}

      {/* Wordmark + tagline — ELEMENTUM sets the mark, single italic line below */}
      <div
        className="welcome-wordmark"
        style={{
          position: 'absolute',
          bottom: 240,
          left: 0,
          right: 0,
          zIndex: 6,
          padding: '0 34px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: 'Cinzel, serif',
            fontSize: 22,
            fontWeight: 500,
            letterSpacing: 10,
            color: INK,
            marginLeft: 10, /* optical centering for tracked caps */
            marginBottom: 22,
          }}
        >
          ELEMENTUM
        </div>
        <p
          className="welcome-tagline"
          style={{
            fontFamily: "'EB Garamond', serif",
            fontSize: 17,
            color: INK_SOFT,
            lineHeight: 1.55,
            margin: '0 auto',
            maxWidth: 300,
            letterSpacing: 0.1,
          }}
        >
          {DP1 ? <>Ten signs. Five energies.<br />Which one are you?</> : <>Your elemental energy,<br />read from the moment you were born.</>}
        </p>
      </div>

      {/* CTA — solid ink pill, tracked Cinzel caps */}
      <div
        className="welcome-cta"
        style={{
          position: 'absolute',
          bottom: 80,
          left: 28,
          right: 28,
          zIndex: 6,
        }}
      >
        <button
          onClick={returning ? onEnterApp : onContinue}
          style={{
            width: '100%',
            padding: '16px 22px',
            background: INK,
            color: SILK,
            border: 0,
            borderRadius: 999,
            fontFamily: 'Cinzel, serif',
            fontSize: 12,
            letterSpacing: 4,
            textTransform: 'uppercase',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            transition: 'transform 200ms ease, box-shadow 200ms ease',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'translateY(0)';
          }}
        >
          {returning ? 'Open Your Reading' : 'Discover Yours'}
          <span
            style={{
              fontFamily: "'EB Garamond', serif",
              fontSize: 18,
              letterSpacing: 0,
            }}
          >
            →
          </span>
        </button>

        {/* "Already mapped?" — elevated ivory pill. Anonymous: opens the
            sign-in sheet. Signed in (e.g. back from Google OAuth): continues
            as the account — into the app if a chart lives on this device. */}
        <div
          style={{
            marginTop: 18,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <button
            type="button"
            onClick={() => (user ? proceedSignedIn() : setAuthOpen(true))}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '8px 18px',
              background: 'rgba(245,239,224,0.72)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
              border: '1px solid rgba(139,115,85,0.18)',
              borderRadius: 999,
              fontFamily: "'EB Garamond', serif",
              fontSize: 13,
              color: INK,
              boxShadow: '0 2px 10px rgba(60,40,20,0.08)',
              cursor: 'pointer',
            }}
          >
            {user ? (
              <>
                <span style={{
                  maxWidth: 190, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  Continue as {user.email}
                </span>
                <span style={{ color: BRONZE_DARK, fontWeight: 500 }}>→</span>
              </>
            ) : returning ? (
              <>
                Have an account?
                <span
                  style={{
                    color: BRONZE_DARK,
                    fontStyle: 'normal',
                    fontWeight: 500,
                    letterSpacing: 0.3,
                  }}
                >
                  Sign in
                </span>
              </>
            ) : (
              <>
                Already mapped?
                <span
                  style={{
                    color: BRONZE_DARK,
                    fontStyle: 'normal',
                    fontWeight: 500,
                    letterSpacing: 0.3,
                  }}
                >
                  Sign in
                </span>
              </>
            )}
          </button>
        </div>

        {/* Legal footer — quiet, but present for reviewers + the curious */}
        <div
          style={{
            marginTop: 14,
            textAlign: 'center',
            fontFamily: "'EB Garamond', serif",
            fontSize: 11,
            color: INK_SOFT,
            opacity: 0.75,
          }}
        >
          {returning && (
            <>
              <button
                type="button"
                onClick={onContinue}
                style={{ background: 'none', border: 0, padding: 0, font: 'inherit', color: 'inherit', cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: 2 }}
              >
                Start a new chart
              </button>
              <span style={{ margin: '0 6px' }}>·</span>
            </>
          )}
          <a href="/legal#terms" target="_blank" rel="noopener" style={{ color: 'inherit', textDecoration: 'none' }}>Terms</a>
          <span style={{ margin: '0 6px' }}>·</span>
          <a href="/legal#privacy" target="_blank" rel="noopener" style={{ color: 'inherit', textDecoration: 'none' }}>Privacy</a>
        </div>
      </div>

      {/* Returning-user sign-in sheet (opens in sign-in mode) */}
      <AuthModal
        open={authOpen}
        initialMode="signin"
        onClose={() => setAuthOpen(false)}
        onSuccess={() => proceedSignedIn()}
      />
    </div>
  );
}
