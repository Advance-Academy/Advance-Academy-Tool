import type { NavItem } from '@/shared/types/navigation'

/**
 * Top-level navigation. Tool routes are '#' placeholders until their
 * feature stage lands — they will be wired to real pages then.
 */
export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Dream Company', href: '#' },
  { label: 'Outreach', href: '#' },
  { label: 'CV Optimizer', href: '#' },
  { label: 'CV Library', href: '#' },
  { label: 'Interview Prep', href: '#' },
]
