import { Platform } from 'react-native';

/**
 * Official Google AdMob TEST unit IDs.
 * Replace with real unit IDs for production builds.
 */
export const AD_UNITS = {
  banner: Platform.select({
    ios: 'ca-app-pub-3940256099942544/2934735716',
    default: 'ca-app-pub-3940256099942544/6300978111',
  }),
  rewarded: Platform.select({
    ios: 'ca-app-pub-3940256099942544/1712485313',
    default: 'ca-app-pub-3940256099942544/5224354917',
  }),
} as const;
