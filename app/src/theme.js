export const NAVY = '#1E2C4F';
export const GOLD = '#D8A748';
export const BURNT = '#C1592B';
export const CREAM_CARD = '#FFFCF6';
export const MUTED_BORDER = 'rgba(30,44,79,0.18)';
export const OUTER_BG = '#EFE6D6';
export const DEVICE_BG = '#F6EFE2';
export const MUTED_TEXT = '#7C7364';

export function shapeClip(shape) {
  if (shape === 'hexagon') return 'polygon(25% 5%,75% 5%,100% 50%,75% 95%,25% 95%,0% 50%)';
  if (shape === 'diamond') return 'polygon(50% 0%,100% 50%,50% 100%,0% 50%)';
  return 'none';
}

export function shapeRadius(shape) {
  if (shape === 'circle') return '50%';
  if (shape === 'squircle') return '32%';
  return '0';
}

export function patternImage(pattern) {
  if (pattern === 'dots')
    return 'repeating-radial-gradient(circle at 12px 12px, rgba(255,255,255,0.55) 0 3px, transparent 3px 16px)';
  if (pattern === 'stripes')
    return 'repeating-linear-gradient(45deg, rgba(255,255,255,0.5) 0 6px, transparent 6px 16px)';
  if (pattern === 'rays')
    return 'repeating-conic-gradient(rgba(255,255,255,0.45) 0deg 15deg, transparent 15deg 45deg)';
  return 'none';
}

export function avatarStyle(color, shape, pattern, size) {
  const clip = shapeClip(shape);
  return {
    width: size,
    height: size,
    flexShrink: 0,
    backgroundColor: color,
    backgroundImage: patternImage(pattern),
    backgroundBlendMode: pattern === 'none' ? 'normal' : 'overlay',
    clipPath: clip,
    borderRadius: clip === 'none' ? shapeRadius(shape) : 0,
    boxShadow: '0 8px 20px rgba(20,29,51,0.18)',
  };
}
