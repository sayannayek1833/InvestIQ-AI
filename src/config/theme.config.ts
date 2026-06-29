/**
 * Apple HID Theme Configuration
 */
export const THEME_CONFIG = {
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  colors: {
    background: '#FFFFFF',
    secondaryBackground: '#F5F5F7',
    primaryText: '#1D1D1F',
    secondaryText: '#6E6E73',
    primaryButton: '#0071E3',
    buttonHover: '#0066CC',
    border: '#E5E5EA',
    success: '#34C759',
    warning: '#FF9F0A',
    danger: '#FF3B30',
  },
  typography: {
    heroTitle: '48px',
    sectionTitle: '32px',
    cardTitle: '22px',
    body: '16px',
    smallText: '14px',
  },
  borderRadius: {
    card: '20px',
    button: '980px',
    input: '14px',
  },
} as const;
