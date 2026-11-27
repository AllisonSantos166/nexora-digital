/*
  The design tokens as data, for the style guide. Keep in step with the
  @theme block in src/styles.css (the CSS is the source of truth).
*/
export const colorGroups = [
  {
    name: 'Surfaces',
    colors: [
      { name: 'bg', hex: '#050208' },
      { name: 'surface', hex: '#0b0614' },
      { name: 'surface-2', hex: '#140b22' },
      { name: 'raised', hex: '#1d1130' },
    ],
  },
  {
    name: 'Text',
    colors: [
      { name: 'fg', hex: '#ffffff' },
      { name: 'soft', hex: '#e2d9f2' },
      { name: 'muted', hex: '#a79dbb' },
      { name: 'faint', hex: '#8a7f9e' },
    ],
  },
  {
    name: 'Violet',
    colors: [
      { name: 'violet-1', hex: '#7c3aed' },
      { name: 'violet-2', hex: '#a855f7' },
      { name: 'violet-3', hex: '#d8b4fe' },
      { name: 'violet-deep', hex: '#2e0a5e' },
    ],
  },
  {
    name: 'Indigo',
    colors: [
      { name: 'indigo-1', hex: '#0f0820' },
      { name: 'indigo-2', hex: '#241046' },
      { name: 'indigo-3', hex: '#4c1d95' },
      { name: 'lilac', hex: '#b9a8d6' },
      { name: 'mist', hex: '#f1e9ff' },
      { name: 'violet', hex: '#8b5cf6' },
      { name: 'violet-text', hex: '#c4a2ff' },
    ],
  },
  {
    name: 'Status',
    colors: [
      { name: 'success', hex: '#6ad8a2' },
      { name: 'danger', hex: '#ff8fa3' },
    ],
  },
]

export const typeScale = [
  { name: 'Display XL', cls: 'display text-[76px]', size: '76 / 1.02, 500, -0.035em' },
  { name: 'Display L', cls: 'display text-[56px]', size: '56 / 1.02, 500, -0.035em' },
  { name: 'Display M', cls: 'display text-[40px]', size: '40 / 1.02, 500, -0.035em' },
  { name: 'Title', cls: 'text-[24px] font-medium tracking-[-0.02em]', size: '24, 500' },
  { name: 'Card title', cls: 'text-[16px] font-medium', size: '16, 500' },
  { name: 'Lede', cls: 'text-[18px] leading-[1.55] text-muted', size: '18 / 1.55, 400' },
  { name: 'Body', cls: 'text-[16px] leading-[1.5] text-soft', size: '16 / 1.5, 400' },
  { name: 'Small', cls: 'text-[14px] text-muted', size: '14, 400' },
  { name: 'Caption', cls: 'text-[13px] text-faint', size: '13, 400' },
]

export const spacing = [4, 8, 12, 16, 20, 24, 32, 40, 56, 80, 128]

export const radii = [
  { name: 'field', px: 14 },
  { name: 'card-sm', px: 20 },
  { name: 'card', px: 28 },
  { name: 'panel', px: 32 },
  { name: 'control (pill)', px: 999 },
]

export const shadows = [
  { name: 'card', value: '0 40px 80px -30px rgb(0 0 0 / 0.85)', cls: 'shadow-card' },
  { name: 'glow-violet', value: '0 0 120px -20px rgb(139 92 246 / 0.6)', cls: 'shadow-glow-violet' },
  { name: 'glow-indigo', value: '0 0 120px -10px rgb(168 85 247 / 0.45)', cls: 'shadow-glow-indigo' },
  { name: 'depth edge', value: 'inset 1px line + 1px top highlight', cls: 'depth' },
]

export const motion = [
  { name: 'reveal', value: '0.8s cubic-bezier(0.22, 1, 0.36, 1), rise 18px', kind: 'reveal' as const },
  { name: 'violet', value: '4.8s ease-in-out infinite (logo glow)', kind: 'violet' as const },
  { name: 'float', value: '8s ease-in-out infinite (hero preview)', kind: 'float' as const },
  { name: 'press', value: '200ms scale 0.97 on :active', kind: 'press' as const },
  { name: 'streaks', value: 'canvas sway, paused off screen and with reduced motion', kind: 'streaks' as const },
]
