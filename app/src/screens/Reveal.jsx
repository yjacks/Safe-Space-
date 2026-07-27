import { NAVY, MUTED_TEXT, GOLD, BURNT, CREAM_CARD, avatarStyle } from '../theme.js';

const CONFETTI_COLORS = [GOLD, BURNT, NAVY];

export function Reveal({ matchName, matchHandle, myAvatar, theirAvatar, onKeepChatting, onExploreMore }) {
  return (
    <div
      style={{
        height: '100%',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        padding: '60px 26px 28px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        textAlign: 'center',
      }}
    >
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: 7,
            height: 7,
            borderRadius: i % 2 ? '50%' : 2,
            background: CONFETTI_COLORS[i % 3],
            top: `${10 + (i * 9) % 70}%`,
            left: `${8 + (i * 23) % 84}%`,
            animation: `sfFadeUp .6s ease-out ${i * 0.08}s both`,
          }}
        />
      ))}

      <div style={{ fontFamily: "'Newsreader',serif", fontSize: 28, color: GOLD, position: 'relative', zIndex: 2 }}>You chose each other.</div>
      <div style={{ fontSize: 13.5, color: MUTED_TEXT, position: 'relative', zIndex: 2 }}>
        You and {matchName} both agreed to share contact info.
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '8px 0', position: 'relative', zIndex: 2 }}>
        <div style={avatarStyle(myAvatar.color, myAvatar.shape, myAvatar.pattern, 64)} />
        <div style={{ width: 24, height: 1.5, background: GOLD }} />
        <div style={avatarStyle(theirAvatar.color, theirAvatar.shape, theirAvatar.pattern, 64)} />
      </div>
      <div
        style={{
          background: CREAM_CARD,
          border: '1px solid rgba(30,44,79,0.1)',
          borderRadius: 16,
          padding: 16,
          width: '100%',
          boxSizing: 'border-box',
          textAlign: 'left',
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>{matchName}</div>
        <div style={{ fontSize: 13, color: MUTED_TEXT, marginTop: 4 }}>Preferred contact: Instagram DM · @{matchHandle}</div>
      </div>
      <button
        onClick={onKeepChatting}
        style={{ background: BURNT, color: '#fff', border: 'none', borderRadius: 999, padding: '15px 26px', fontSize: 14.5, fontWeight: 700, cursor: 'pointer', position: 'relative', zIndex: 2 }}
      >
        Keep chatting
      </button>
      <button
        onClick={onExploreMore}
        style={{ background: 'none', border: 'none', color: MUTED_TEXT, fontSize: 13, cursor: 'pointer', textDecoration: 'underline', position: 'relative', zIndex: 2 }}
      >
        Explore more matches
      </button>
    </div>
  );
}
