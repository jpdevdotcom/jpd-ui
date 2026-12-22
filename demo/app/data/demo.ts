export type IconName =
  | 'grid' | 'palette' | 'type' | 'box' | 'layout' | 'motion' | 'github' | 'external'
  | 'copy' | 'check' | 'close' | 'download' | 'terminal' | 'chevron' | 'search' | 'bell' | 'eye'

export const repo = {
  name: 'JPD UI',
  summary: 'A calm, minimal UI system for Nuxt and DaisyUI, packaged as a Claude Code skill.',
  href: 'https://github.com/jpdevdotcom/jpd-ui',
  version: '1.0.0',
  license: 'MIT',
  install: ['/plugin marketplace add jpdevdotcom/jpd-ui', '/plugin install jpd-ui@jpd-ui'],
}

export const sections: { id: string; title: string; icon: IconName; count?: number }[] = [
  { id: 'overview', title: 'Overview', icon: 'grid' },
  { id: 'palette', title: 'Palette', icon: 'palette' },
  { id: 'type', title: 'Type', icon: 'type' },
  { id: 'components', title: 'Components', icon: 'box' },
  { id: 'patterns', title: 'Patterns', icon: 'layout' },
  { id: 'motion', title: 'Motion', icon: 'motion' },
]

/** The rules that carry the look, shown on the overview. */
export const facts = [
  { label: 'Edges', value: '1px hairlines, no shadows on panels' },
  { label: 'Color', value: 'Navy ink and one blue signal' },
  { label: 'Type', value: 'Geist, hierarchy from weight' },
  { label: 'Motion', value: 'One curve that settles, no bounce' },
]

export interface Swatch {
  name: string
  use: string
  light: string
  dark: string
}

export const swatches: Swatch[] = [
  { name: 'Page', use: 'Behind the panels', light: '#ffffff', dark: '#161616' },
  { name: 'Surface', use: 'Panels, menus, toasts', light: '#ffffff', dark: '#1d1d1d' },
  { name: 'Well', use: 'Tag fill, quiet areas', light: '#f4f6fa', dark: '#232323' },
  { name: 'Line', use: 'Tag borders, solid dividers', light: '#e4e7ee', dark: '#2d2d2d' },
  { name: 'Ink', use: 'All text and icons', light: '#121a2e', dark: '#ececec' },
  { name: 'Accent', use: 'The one signal color', light: '#2d5cf3', dark: '#3c82f5' },
  { name: 'Success', use: 'Status and confirmations', light: '#16935f', dark: '#4ad39a' },
  { name: 'Error', use: 'Errors only', light: '#c8323c', dark: '#ff7a82' },
]

/** Tints mixed from the ink, so they're right in both themes. */
export const mixes = [
  { name: 'Muted text', formula: 'Ink 62%', cls: 'text-muted' },
  { name: 'Faint text', formula: 'Ink 45%', cls: 'text-faint' },
  { name: 'Hairline', formula: 'Ink 11% (9% dark)', cls: 'mix-line' },
  { name: 'Hover', formula: 'Ink 3%', cls: 'mix-hover' },
  { name: 'Pressed', formula: 'Ink 6%', cls: 'mix-press' },
  { name: 'Accent wash', formula: 'Accent 6%', cls: 'mix-wash' },
]

export const typeScale = [
  { role: 'Page title', spec: '22px, 600, -0.022em', cls: 'type-title', sample: 'Jan Phillip Dacallos' },
  { role: 'Section title', spec: '19px, 600, -0.018em', cls: 'section-title', sample: 'Selected projects' },
  { role: 'Item title', spec: '17px, 600, -0.012em', cls: 'type-item', sample: 'Development Team Lead' },
  { role: 'Body', spec: '15px, 400, 1.6 leading', cls: 'type-body', sample: 'Software engineer with hands-on experience building production-grade web applications.' },
  { role: 'Secondary', spec: '14px, muted', cls: 'text-muted text-sm', sample: 'Cebu City, Philippines' },
  { role: 'Meta', spec: '12.8px, faint, tabular', cls: 'text-faint text-[0.8rem] tabular-nums', sample: 'Jun 2025 – Present, 1 yr 7 mos' },
]

/** Real projects, from the portfolio this system came from. */
export const projects = [
  {
    name: 'PawMed AI',
    kind: 'AI web app',
    group: 'ai',
    icon: '/projects/pawmedai.webp',
    summary: 'Turns clinical pet photos into structured diagnostic briefs in under 5 minutes, for vets, students, and pet owners.',
    stack: ['Next.js', 'TypeScript', 'LangChain', 'Mistral AI'],
    href: 'https://pawmedai.com/',
  },
  {
    name: 'Lakbay Norte',
    kind: 'Android app',
    group: 'mobile',
    icon: '/projects/lakbay-norte.webp',
    summary: 'A free, offline-first travel app for discovering beaches, islands, routes, town highlights, and local food stops across Northern Samar.',
    stack: ['Android', 'TypeScript', 'Offline-first'],
    href: 'https://play.google.com/store/apps/details?id=com.jpdevdotcom.lakbaynorte',
  },
  {
    name: 'Better Catarman',
    kind: 'Civic portal',
    group: 'web',
    icon: '/projects/better-catarman.webp',
    summary: 'Requirements, offices, barangays, hotlines, and public records for Catarman, Northern Samar, gathered in one simple place.',
    stack: ['Nuxt', 'Vue.js', 'TypeScript', 'Tailwind CSS'],
    href: 'https://bettercatarman.org/',
  },
  {
    name: 'Northern Samar Budget',
    kind: 'Open data',
    group: 'web',
    icon: '/projects/nsamar-budget.webp',
    summary: 'Every 2027 national budget project traced to Northern Samar, with the NEP and House Bill amounts side by side.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    href: 'https://budget.bettercatarman.org/',
  },
]

export const motions = [
  { name: 'Press', detail: 'Buttons give a little on pointer-down', spec: '100ms, scale 0.97' },
  { name: 'Grow from origin', detail: 'A dialog grows out of its button and shrinks back into it', spec: '420ms in, 300ms out' },
  { name: 'Glide', detail: 'A highlight slides to the new choice instead of blinking', spec: '320ms' },
  { name: 'Confirm', detail: 'A toast rises in, and a repeat replaces it in place', spec: '320ms in, 200ms out' },
  { name: 'Reveal', detail: 'The new theme spreads in a circle from the switch', spec: '520ms' },
]
