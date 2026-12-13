import type { Theme } from './types';

/**
 * Dark theme for flat "bento" dashboards: no borders or shadows, one soft blue accent,
 * and a map that reads on a dark tile (light walls, neutral floor).
 */
export const bentoTheme: Theme = {
  name: 'bento',
  colors: {
    cardBg: 'var(--ha-card-background, var(--card-background-color, #1c1c1c))',
    surfaceBg: 'rgba(255, 255, 255, 0.06)',
    surfaceSecondary: 'rgba(255, 255, 255, 0.06)',
    surfaceTertiary: 'rgba(255, 255, 255, 0.1)',
    surfaceBgHover: 'rgba(255, 255, 255, 0.1)',

    textPrimary: '#e8e8e8',
    textPrimaryInvert: '#1c1c1c',
    textSecondary: '#9e9e9e',
    textTertiary: '#7a7a7a',

    accentColor: '#90caf9',
    accentColorHover: '#b3dcfb',
    accentBg: 'rgba(144, 202, 249, 0.18)',
    accentBgHover: 'rgba(144, 202, 249, 0.26)',
    accentBgSecondary: 'rgba(144, 202, 249, 0.1)',
    accentBgSecondaryHover: 'rgba(144, 202, 249, 0.18)',
    accentBgTransparent: 'rgba(144, 202, 249, 0.18)',
    accentShadow: 'transparent',
    accentColorShadowColor: 'transparent',

    warningColor: '#f48fb1',
    warningShadow: 'transparent',
    errorColor: '#ef5350',
    errorColorHover: '#e57373',
    errorShadow: 'transparent',

    borderColor: 'rgba(255, 255, 255, 0.08)',
    overlayBg: 'rgba(0, 0, 0, 0.3)',
    cardShadow: 'transparent',
    cardShadowHover: 'transparent',
    handleShadow: 'transparent',
    handleBg: 'rgba(255, 255, 255, 0.15)',
    backdropBg: 'rgba(0, 0, 0, 0.6)',

    toggleActive: 'rgba(144, 202, 249, 0.18)',
    toggleActiveBorder: 'transparent',
    toggleActiveShadowColor: 'transparent',
  },
  map: {
    floor: 'rgba(255, 255, 255, 0.22)',
    wall: 'rgba(190, 190, 190, 1)',
    robot: '#90caf9',
    charger: '#a5d6a7',
    zone: 'rgba(144, 202, 249, 1)',
  },
};
