import { NAVY, GOLD, BURNT } from './theme.js';

export const colorOptions = [
  { v: NAVY, n: 'Navy' },
  { v: BURNT, n: 'Burnt Orange' },
  { v: GOLD, n: 'Gold' },
  { v: '#8B5E3C', n: 'Terracotta' },
  { v: '#6B4A6B', n: 'Plum' },
];

export const shapeOptions = ['circle', 'squircle', 'hexagon', 'diamond'];
export const patternOptions = ['none', 'dots', 'stripes', 'rays'];

export const interestCatalog = [
  'Hiking',
  'Live music',
  'Cooking',
  'Faith & spirituality',
  'Reading',
  'Travel',
  'Board games',
  'Volunteering',
  'Film',
  'Art',
];

export const stageDefs = [
  { n: 1, label: 'Avatar & Interests', desc: 'Who you are, before what you look like.' },
  { n: 2, label: 'Voice', desc: 'Hear each other, for the first time.' },
  { n: 3, label: 'Unedited Photo', desc: 'One real, unfiltered photo.' },
  { n: 4, label: 'Contact Info', desc: 'Take it beyond Safe Space.' },
];

export const candidates = [
  { name: 'Jordan', handle: 'jordan.hikes', color: BURNT, shape: 'hexagon', pattern: 'dots', compat: 87, tags: ['Hiking', 'Reading'] },
  { name: 'Sam', handle: 'sam.frames', color: NAVY, shape: 'diamond', pattern: 'stripes', compat: 74, tags: ['Live music', 'Film'] },
  { name: 'Priya', handle: 'priya.cooks', color: GOLD, shape: 'squircle', pattern: 'rays', compat: 81, tags: ['Cooking', 'Art'] },
  { name: 'Alex', handle: 'alex.roams', color: '#6B4A6B', shape: 'circle', pattern: 'none', compat: 69, tags: ['Travel', 'Volunteering'] },
];

export const chatSeed = [
  { from: 'them', text: "Hi! I loved that you listed volunteering — what's that been like for you?" },
  { from: 'me', text: "It's grounding, honestly. Keeps me humble. What pulled you to Safe Space?" },
  { from: 'them', text: 'Wanting to actually know someone before the photo does the talking.' },
];

export const starters = [
  "What's a perfect Saturday look like for you?",
  'What do you value that surprises people?',
  'What are you hoping to find here?',
  'What made you smile this week?',
];
