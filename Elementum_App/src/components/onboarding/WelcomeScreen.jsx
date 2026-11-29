// ===================================================================
// SCREEN 1 — WELCOME (DES_04 §6, Ink & Pigment v2)
// Ported verbatim from Design/flow/welcome.jsx in the v2 bundle.
// Aged silk ground with two keyed ink-wash layers (distant ridges above,
// island cluster below). No central glyph or masthead — the Reveal mark
// is withheld until §9. ELEMENTUM wordmark IS the identity mark here.
// ===================================================================

import { useState } from 'react';
import { INK, INK_SOFT, SILK, BRONZE_DARK, StatusBar } from '../../styles/tokens.jsx';
import { useAuth } from '../../store/authContext.jsx';
import { useChart } from '../../store/chartContext.jsx';
import AuthModal from '../dashboard/AuthModal.jsx';

// `onEnterApp` — returning account with a chart already on this device →
// Loading → the reading catalogue (owner ruling 2026-09-10: no onboarding, no
// Today detour). `onContinue` — into onboarding (new chart / new device).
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

      {/* Pre-Beta P1 (owner 2026-11-29): the ten Day Masters, so the first screen shows
          what a reader is about to find. The plates are the stems' own; nothing is redrawn. */}
      <div className="welcome-tagline" aria-hidden="true" style={{ position: 'absolute', top: '13%', left: 0, right: 0, zIndex: 5, display: 'grid', gridTemplateColumns: 'repeat(5, 54px)', justifyContent: 'center', gap: '10px 8px', pointerEvents: 'none' }}>
        {[['jia', 'wood'], ['yi', 'wood'], ['bing', 'fire'], ['ding', 'fire'], ['wu', 'earth'], ['ji', 'earth'], ['geng', 'metal'], ['xin', 'metal'], ['ren', 'water'], ['gui', 'water']].map(([py, el]) => (
          <img key={py} src={`/concept-arts/stems/proc/${py}-${el}.png`} alt="" style={{ width: 54, height: 54, objectFit: 'contain', mixBlendMode: 'multiply' }} />
        ))}
      </div>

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
          Your elemental energy,<br />read from the moment you were born.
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
          onClick={onContinue}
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
          Discover Yours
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
