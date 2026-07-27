import { GOLD, MUTED_TEXT, BURNT, avatarStyle } from '../theme.js';

export function Matched({ matchName, myAvatar, theirAvatar, onStartConversation, onBackToDiscovery }) {
  return (
    <div
      style={{
        height: '100%',
        boxSizing: 'border-box',
        padding: '60px 26px 28px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        textAlign: 'center',
      }}
    >
      <div style={{ fontFamily: "'Newsreader',serif", fontSize: 30, color: GOLD }}>It's a match!</div>
      <div style={{ fontSize: 14, color: MUTED_TEXT }}>You and {matchName} both said hello.</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, margin: '10px 0' }}>
        <div style={avatarStyle(myAvatar.color, myAvatar.shape, myAvatar.pattern, 64)} />
        <div style={{ width: 10, height: 10, borderRadius: '50%', background: GOLD, animation: 'sfPulse 1.4s ease-in-out infinite' }} />
        <div style={avatarStyle(theirAvatar.color, theirAvatar.shape, theirAvatar.pattern, 64)} />
      </div>
      <button
        onClick={onStartConversation}
        style={{ background: BURNT, color: '#fff', border: 'none', borderRadius: 999, padding: '15px 26px', fontSize: 15, fontWeight: 700, cursor: 'pointer' }}
      >
        Start the conversation
      </button>
      <button onClick={onBackToDiscovery} style={{ background: 'none', border: 'none', color: MUTED_TEXT, fontSize: 13, cursor: 'pointer', textDecoration: 'underline' }}>
        Back to Shared Space
      </button>
    </div>
  );
}
