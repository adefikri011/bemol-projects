import { StyleSheet } from 'react-native';

import { fontFamilies } from '../../../theme';
import {
  onboardingColors as colors,
  onboardingSpacing,
} from '../theme';

export const styles = StyleSheet.create({
  slide: {
    flex: 1,
  },
  hero: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageWrap: {
    height: '100%',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  copy: {
    paddingHorizontal: onboardingSpacing.horizontal,
    paddingTop: 8,
  },
  kickerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  kickerDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    borderColor: colors.ink,
  },
  kicker: {
    fontFamily: fontFamilies.bold,
    fontSize: 11,
    lineHeight: 16,
    letterSpacing: 1.2,
    color: colors.quiet,
  },
  title: {
    marginTop: 10,
    fontFamily: fontFamilies.extraBold,
    lineHeight: 34,
    letterSpacing: -0.8,
    color: colors.ink,
  },
  subtitle: {
    marginTop: 10,
    fontFamily: fontFamilies.regular,
    fontSize: 15,
    lineHeight: 23,
    color: colors.muted,
  },
});
