import { NAVY, MUTED_TEXT, MUTED_BORDER, CREAM_CARD, BURNT, avatarStyle } from '../theme.js';
import { candidates } from '../data.js';

export function Discovery({ onOpenSettings, onConnect }) {
  return (
    <div style={{ height: '100%', overflow: 'auto', boxSizing: 'border-box', padding: '60px 22px 28px', display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <div style={{ fontFamily: "'Newsreader',serif", fontSize: 24, color: NAVY }}>Shared Space</div>
          <div style={{ fontSize: 13, color: MUTED_TEXT, marginTop: 2 }}>Say hello with personality first.</div>
        </div>
        <button
          onClick={onOpenSettings}
          style={{ background: 'none', border: 'none', color: BURNT, fontSize: 12.5, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}
        >
          Preferences ›
        </button>
      </div>

      {candidates.map((cand) => (
        <div
          key={cand.name}
          style={{ display: 'flex', gap: 14, alignItems: 'center', background: CREAM_CARD, border: '1px solid ' + MUTED_BORDER, borderRadius: 18, padding: 14 }}
        >
          <div style={avatarStyle(cand.color, cand.shape, cand.pattern, 56)} />
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>
              {cand.name} · <span style={{ color: BURNT }}>{cand.compat}% aligned</span>
            </div>
            <div style={{ display: 'flex', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
              {cand.tags.map((tag) => (
                <span key={tag} style={{ fontSize: 11.5, background: 'rgba(30,44,79,0.07)', color: NAVY, padding: '4px 9px', borderRadius: 999 }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <button
            onClick={() => onConnect(cand)}
            style={{
              border: '1.5px solid ' + BURNT,
              color: BURNT,
              background: 'none',
              borderRadius: 999,
              padding: '9px 14px',
              fontSize: 12.5,
              fontWeight: 700,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            Say hello
          </button>
        </div>
      ))}
    </div>
  );
}
