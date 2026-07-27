import { NAVY, MUTED_BORDER, CREAM_CARD, BURNT, GOLD, avatarStyle } from '../theme.js';
import { stageDefs, starters } from '../data.js';

export function Conversation({ matchName, theirAvatar, trustLevel, chatMessages, onBack, onOpenProgress, onUseStarter }) {
  const trustBadgeText = `Trust Lvl ${trustLevel} · ${stageDefs[trustLevel - 1].label}`;

  return (
    <div style={{ height: '100%', overflow: 'auto', boxSizing: 'border-box', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '60px 20px 12px', display: 'flex', alignItems: 'center', gap: 10, borderBottom: '1px solid rgba(30,44,79,0.08)' }}>
        <button onClick={onBack} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 18, color: NAVY, padding: 0 }}>
          ‹
        </button>
        <div style={avatarStyle(theirAvatar.color, theirAvatar.shape, theirAvatar.pattern, 30)} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>{matchName}</div>
        </div>
        <button
          onClick={onOpenProgress}
          style={{ background: NAVY, color: GOLD, border: 'none', borderRadius: 999, padding: '6px 11px', fontSize: 11, fontWeight: 700, cursor: 'pointer', whiteSpace: 'nowrap' }}
        >
          {trustBadgeText}
        </button>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
        {chatMessages.map((msg, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: msg.from === 'me' ? 'flex-end' : 'flex-start' }}>
            <div
              style={{
                maxWidth: '78%',
                padding: '10px 14px',
                borderRadius: 16,
                fontSize: 13.5,
                lineHeight: 1.4,
                background: msg.from === 'me' ? NAVY : CREAM_CARD,
                color: msg.from === 'me' ? '#fff' : NAVY,
                border: msg.from === 'me' ? 'none' : '1px solid ' + MUTED_BORDER,
              }}
            >
              {msg.text}
            </div>
          </div>
        ))}
      </div>

      <div style={{ padding: '10px 16px', display: 'flex', gap: 8, overflowX: 'auto' }}>
        {starters.map((text) => (
          <button
            key={text}
            onClick={() => onUseStarter(text)}
            style={{
              flexShrink: 0,
              background: CREAM_CARD,
              border: '1px solid rgba(30,44,79,0.15)',
              color: NAVY,
              borderRadius: 999,
              padding: '8px 13px',
              fontSize: 12,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
            }}
          >
            {text}
          </button>
        ))}
      </div>

      <div style={{ padding: '8px 16px 18px' }}>
        <button
          onClick={onOpenProgress}
          style={{ width: '100%', background: 'none', border: '1.5px solid ' + BURNT, color: BURNT, borderRadius: 999, padding: 12, fontSize: 13.5, fontWeight: 700, cursor: 'pointer' }}
        >
          View Trust Progress →
        </button>
      </div>
    </div>
  );
}
