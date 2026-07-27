import { NAVY, MUTED_TEXT, GOLD, BURNT, CREAM_CARD } from '../theme.js';
import { stageDefs } from '../data.js';

export function StageProgress({
  trustLevel,
  matchName,
  safetyModalOpen,
  consentWaiting,
  reportOpen,
  pausedOpen,
  onBack,
  onRequestAdvance,
  onConfirmSafety,
  onPauseConvo,
  onReportConcern,
  onCloseReport,
  onResumeConvo,
}) {
  const showAdvanceButton = !(safetyModalOpen || consentWaiting || reportOpen || pausedOpen);
  const advanceLabel = trustLevel < 4 ? `Request Stage ${trustLevel + 1}: ${stageDefs[trustLevel].label}` : 'Request to Reveal & Connect';
  const nextStageLabel = trustLevel < 4 ? `Stage ${trustLevel + 1}: ${stageDefs[trustLevel].label}` : 'the final reveal';

  return (
    <div style={{ height: '100%', position: 'relative', overflow: 'hidden' }}>
      <div style={{ height: '100%', overflow: 'auto', boxSizing: 'border-box', padding: '60px 22px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: NAVY, padding: 0 }}>
            ‹
          </button>
          <div style={{ fontFamily: "'Newsreader',serif", fontSize: 22, color: NAVY }}>Trust Progress</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          {stageDefs.map((d) => {
            const status = d.n < trustLevel ? 'done' : d.n === trustLevel ? 'current' : 'upcoming';
            return (
              <div key={d.n} style={{ display: 'flex', gap: 14 }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 13,
                      fontWeight: 700,
                      color: status === 'done' ? NAVY : status === 'current' ? '#fff' : '#9C9284',
                      background: status === 'done' ? GOLD : status === 'current' ? BURNT : 'transparent',
                      border: status === 'upcoming' ? '1.5px solid rgba(30,44,79,0.25)' : 'none',
                      animation: status === 'current' ? 'sfPulse 1.8s ease-in-out infinite' : 'none',
                    }}
                  >
                    {status === 'done' ? '✓' : String(d.n)}
                  </div>
                  {d.n < 4 && (
                    <div style={{ width: 2, flex: 1, minHeight: 26, background: d.n < trustLevel ? GOLD : 'rgba(30,44,79,0.15)', marginTop: 2 }} />
                  )}
                </div>
                <div style={{ paddingBottom: 26 }}>
                  <div style={{ fontSize: 14, fontWeight: 700, color: status === 'upcoming' ? '#9C9284' : NAVY }}>
                    Stage {d.n}: {d.label}
                  </div>
                  <div style={{ fontSize: 12.5, color: MUTED_TEXT, marginTop: 2 }}>{d.desc}</div>
                </div>
              </div>
            );
          })}
        </div>

        {showAdvanceButton && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 6 }}>
            <button
              onClick={onRequestAdvance}
              style={{ background: BURNT, color: '#fff', border: 'none', borderRadius: 999, padding: 15, fontSize: 14.5, fontWeight: 700, cursor: 'pointer' }}
            >
              {advanceLabel}
            </button>
            <div style={{ fontSize: 11.5, color: MUTED_TEXT, textAlign: 'center' }}>Both of you must agree before moving forward.</div>
          </div>
        )}
      </div>

      {safetyModalOpen && (
        <ModalOverlay align="flex-end">
          <div
            style={{
              width: '100%',
              background: CREAM_CARD,
              borderRadius: '22px 22px 0 0',
              padding: 22,
              boxSizing: 'border-box',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              animation: 'sfFadeUp .25s ease-out',
            }}
          >
            <div style={{ fontFamily: "'Newsreader',serif", fontSize: 19, color: NAVY }}>Quick safety check-in</div>
            <div style={{ fontSize: 13, color: MUTED_TEXT, lineHeight: 1.5 }}>
              Moving to {nextStageLabel} shares more of who you are. Make sure you're comfortable continuing.
            </div>
            <button
              onClick={onConfirmSafety}
              style={{ background: BURNT, color: '#fff', border: 'none', borderRadius: 999, padding: 13, fontSize: 14, fontWeight: 700, cursor: 'pointer' }}
            >
              I'm comfortable, continue
            </button>
            <button
              onClick={onPauseConvo}
              style={{ background: 'none', border: '1.5px solid rgba(30,44,79,0.25)', color: NAVY, borderRadius: 999, padding: 12, fontSize: 13.5, fontWeight: 700, cursor: 'pointer' }}
            >
              Pause for now
            </button>
            <button onClick={onReportConcern} style={{ background: 'none', border: 'none', color: BURNT, fontSize: 13, cursor: 'pointer', padding: 2 }}>
              Report a concern
            </button>
          </div>
        </ModalOverlay>
      )}

      {consentWaiting && (
        <ModalOverlay align="center">
          <div
            style={{
              background: CREAM_CARD,
              borderRadius: 20,
              padding: '28px 24px',
              textAlign: 'center',
              width: '78%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', gap: 6 }}>
              <div style={{ width: 9, height: 9, borderRadius: '50%', background: GOLD, animation: 'sfPulse 1s infinite' }} />
              <div style={{ width: 9, height: 9, borderRadius: '50%', background: GOLD, animation: 'sfPulse 1s infinite .2s' }} />
              <div style={{ width: 9, height: 9, borderRadius: '50%', background: GOLD, animation: 'sfPulse 1s infinite .4s' }} />
            </div>
            <div style={{ fontSize: 14.5, fontWeight: 700, color: NAVY }}>Waiting for {matchName} to agree…</div>
            <div style={{ fontSize: 12, color: MUTED_TEXT }}>You'll both need to confirm to continue.</div>
          </div>
        </ModalOverlay>
      )}

      {reportOpen && (
        <ModalOverlay align="center">
          <div style={{ background: CREAM_CARD, borderRadius: 20, padding: 24, textAlign: 'center', width: '78%', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: "'Newsreader',serif", fontSize: 18, color: NAVY }}>Thanks for flagging this</div>
            <div style={{ fontSize: 13, color: MUTED_TEXT, lineHeight: 1.5 }}>
              Our safety team will review this conversation within 24 hours. You can keep chatting or step away.
            </div>
            <button
              onClick={onCloseReport}
              style={{ background: NAVY, color: '#fff', border: 'none', borderRadius: 999, padding: 12, fontSize: 13.5, fontWeight: 700, cursor: 'pointer' }}
            >
              Done
            </button>
          </div>
        </ModalOverlay>
      )}

      {pausedOpen && (
        <ModalOverlay align="center">
          <div style={{ background: CREAM_CARD, borderRadius: 20, padding: 24, textAlign: 'center', width: '78%', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontFamily: "'Newsreader',serif", fontSize: 18, color: NAVY }}>Conversation paused</div>
            <div style={{ fontSize: 13, color: MUTED_TEXT, lineHeight: 1.5 }}>Take the time you need. Nothing advances until you're ready.</div>
            <button
              onClick={onResumeConvo}
              style={{ background: BURNT, color: '#fff', border: 'none', borderRadius: 999, padding: 12, fontSize: 13.5, fontWeight: 700, cursor: 'pointer' }}
            >
              Resume
            </button>
          </div>
        </ModalOverlay>
      )}
    </div>
  );
}

function ModalOverlay({ children, align }) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'rgba(20,29,51,0.55)',
        display: 'flex',
        alignItems: align === 'flex-end' ? 'flex-end' : 'center',
        justifyContent: align === 'center' ? 'center' : undefined,
        zIndex: 30,
      }}
    >
      {children}
    </div>
  );
}
