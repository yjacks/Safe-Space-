import { NAVY, MUTED_TEXT, MUTED_BORDER, CREAM_CARD, BURNT, avatarStyle } from '../theme.js';
import { colorOptions, shapeOptions, patternOptions, interestCatalog } from '../data.js';

export function Onboarding({
  avatarColor,
  avatarShape,
  avatarPattern,
  interests,
  values,
  lookingFor,
  onSelectColor,
  onSelectShape,
  onSelectPattern,
  onToggleInterest,
  onValuesChange,
  onLookingForChange,
  onEnter,
}) {
  return (
    <div style={{ height: '100%', overflow: 'auto', boxSizing: 'border-box', padding: '60px 22px 28px', display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div>
        <div style={{ fontFamily: "'Newsreader',serif", fontSize: 26, color: NAVY, lineHeight: 1.15 }}>Build your Safe Space self</div>
        <div style={{ fontSize: 13.5, color: MUTED_TEXT, marginTop: 4 }}>Start with who you are — not what you look like.</div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, margin: '4px 0 6px' }}>
        <div style={avatarStyle(avatarColor, avatarShape, avatarPattern, 140)} />
        <div style={{ fontSize: 12, color: MUTED_TEXT }}>Your avatar — customize below</div>
      </div>

      <div>
        <SectionLabel>Color</SectionLabel>
        <div style={{ display: 'flex', gap: 10 }}>
          {colorOptions.map((c) => (
            <button
              key={c.v}
              onClick={() => onSelectColor(c.v)}
              aria-label={c.n}
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                background: c.v,
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                boxShadow: avatarColor === c.v ? '0 0 0 3px #F6EFE2, 0 0 0 5px ' + NAVY : 'none',
              }}
            />
          ))}
        </div>
      </div>

      <div>
        <SectionLabel>Shape</SectionLabel>
        <div style={{ display: 'flex', gap: 10 }}>
          {shapeOptions.map((v) => (
            <button
              key={v}
              onClick={() => onSelectShape(v)}
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: avatarShape === v ? 'rgba(30,44,79,0.1)' : CREAM_CARD,
                border: '1px solid ' + (avatarShape === v ? NAVY : MUTED_BORDER),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <span style={avatarStyle(NAVY, v, 'none', 22)} />
            </button>
          ))}
        </div>
      </div>

      <div>
        <SectionLabel>Pattern</SectionLabel>
        <div style={{ display: 'flex', gap: 10 }}>
          {patternOptions.map((v) => (
            <button
              key={v}
              onClick={() => onSelectPattern(v)}
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: avatarPattern === v ? 'rgba(30,44,79,0.1)' : CREAM_CARD,
                border: '1px solid ' + (avatarPattern === v ? NAVY : MUTED_BORDER),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
              }}
            >
              <span style={avatarStyle(avatarColor, avatarShape, v, 22)} />
            </button>
          ))}
        </div>
      </div>

      <div>
        <SectionLabel>What lights you up?</SectionLabel>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {interestCatalog.map((label) => {
            const on = interests.includes(label);
            return (
              <button
                key={label}
                onClick={() => onToggleInterest(label)}
                style={{
                  border: on ? 'none' : '1px solid ' + MUTED_BORDER,
                  background: on ? BURNT : CREAM_CARD,
                  color: on ? '#fff' : NAVY,
                  borderRadius: 999,
                  padding: '8px 13px',
                  fontSize: 12.5,
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <SectionLabel tight>What matters to you</SectionLabel>
        <textarea
          value={values}
          onChange={onValuesChange}
          placeholder="Honesty, curiosity, showing up for people…"
          rows={2}
          style={{
            resize: 'none',
            border: '1px solid rgba(30,44,79,0.18)',
            borderRadius: 12,
            padding: '10px 12px',
            fontSize: 14,
            color: NAVY,
            background: CREAM_CARD,
            outline: 'none',
          }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <SectionLabel tight>What you're looking for</SectionLabel>
        <textarea
          value={lookingFor}
          onChange={onLookingForChange}
          placeholder="Someone patient, who values real conversation…"
          rows={2}
          style={{
            resize: 'none',
            border: '1px solid rgba(30,44,79,0.18)',
            borderRadius: 12,
            padding: '10px 12px',
            fontSize: 14,
            color: NAVY,
            background: CREAM_CARD,
            outline: 'none',
          }}
        />
      </div>

      <button
        onClick={onEnter}
        style={{
          marginTop: 6,
          background: BURNT,
          color: '#fff',
          border: 'none',
          borderRadius: 999,
          padding: 15,
          fontSize: 15,
          fontWeight: 700,
          cursor: 'pointer',
        }}
      >
        Enter Safe Space →
      </button>
    </div>
  );
}

function SectionLabel({ children, tight }) {
  return (
    <div
      style={{
        fontSize: 12.5,
        fontWeight: 700,
        color: NAVY,
        letterSpacing: '.02em',
        textTransform: 'uppercase',
        marginBottom: tight ? 0 : 8,
      }}
    >
      {children}
    </div>
  );
}
