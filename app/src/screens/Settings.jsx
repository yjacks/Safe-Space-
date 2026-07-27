import { NAVY, MUTED_TEXT, MUTED_BORDER, CREAM_CARD, BURNT } from '../theme.js';

export function Settings({ faithEnabled, onBack, onToggleFaith }) {
  return (
    <div style={{ height: '100%', overflow: 'auto', boxSizing: 'border-box', padding: '60px 22px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: NAVY, padding: 0 }}>
          ‹
        </button>
        <div style={{ fontFamily: "'Newsreader',serif", fontSize: 22, color: NAVY }}>Matching preferences</div>
      </div>

      <div style={{ background: CREAM_CARD, border: '1px solid ' + MUTED_BORDER, borderRadius: 18, padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: NAVY }}>Values-aligned matching</div>
          <div
            onClick={onToggleFaith}
            style={{
              width: 46,
              height: 26,
              borderRadius: 13,
              background: faithEnabled ? BURNT : 'rgba(30,44,79,0.15)',
              position: 'relative',
              cursor: 'pointer',
              transition: 'background .2s',
            }}
          >
            <div
              style={{
                width: 22,
                height: 22,
                borderRadius: '50%',
                background: '#fff',
                position: 'absolute',
                top: 2,
                left: faithEnabled ? 22 : 2,
                transition: 'left .2s',
                boxShadow: '0 1px 3px rgba(0,0,0,0.3)',
              }}
            />
          </div>
        </div>
        <div style={{ fontSize: 13, color: MUTED_TEXT, lineHeight: 1.55 }}>
          Optionally match only with people who've opted into the same community-vetted, values-based filter. Off by default — most people never turn
          this on.
        </div>
      </div>
    </div>
  );
}
