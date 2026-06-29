/**
 * Application routes and navigation hierarchy
 */
export interface NavRoute {
  label: string;
  path: string;
  iconName: string;
}

export const ROUTES_CONFIG = {
  landing: '/',
  dashboard: '/dashboard',
  research: '/research',
  history: '/history',
  settings: '/settings',
  about: '/about',
} as const;

export const NAV_ROUTES: NavRoute[] = [
  { label: 'Dashboard', path: ROUTES_CONFIG.dashboard, iconName: 'LayoutDashboard' },
  { label: 'Research', path: ROUTES_CONFIG.research, iconName: 'Search' },
  { label: 'History', path: ROUTES_CONFIG.history, iconName: 'History' },
  { label: 'Settings', path: ROUTES_CONFIG.settings, iconName: 'Settings' },
  { label: 'About', path: ROUTES_CONFIG.about, iconName: 'Info' },
];
