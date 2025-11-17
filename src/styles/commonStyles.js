import { COLORS, SPACING, SIZES, TYPOGRAPHY, SHADOWS } from '../constants/designTokens';

export const containerStyles = {
  width: SIZES.containerWidth,
  height: SIZES.containerHeight,
  backgroundColor: COLORS.background.primary,
  borderRadius: SIZES.containerBorderRadius,
  border: `1px solid ${COLORS.border.light}`,
  boxShadow: SHADOWS.container,
  overflow: 'hidden',
  display: 'flex',
  flexDirection: 'column',
  paddingTop: SPACING.containerPadding,
  paddingBottom: SPACING.containerPadding,
  boxSizing: 'border-box',
};

export const itemStyles = {
  width: '100%',
  height: SIZES.itemHeight,
  display: 'flex',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: `${SPACING.itemPaddingTop} ${SPACING.itemPaddingRight} ${SPACING.itemPaddingBottom} ${SPACING.itemPaddingLeft}`,
  cursor: 'pointer',
  boxSizing: 'border-box',
};

export const textStyles = {
  fontFamily: TYPOGRAPHY.fontFamily,
  fontSize: TYPOGRAPHY.fontSize,
  fontWeight: TYPOGRAPHY.fontWeight,
  lineHeight: TYPOGRAPHY.lineHeight,
  letterSpacing: TYPOGRAPHY.letterSpacing,
  color: COLORS.text.primary,
  userSelect: 'none',
  verticalAlign: 'middle',
};

export const horizontalLineContainerStyles = {
  height: SPACING.lineContainerHeight,
  padding: `${SPACING.linePaddingTop} ${SPACING.linePaddingHorizontal} ${SPACING.linePaddingBottom} ${SPACING.linePaddingHorizontal}`,
  display: 'flex',
  alignItems: 'center',
};

export const horizontalLineStyles = {
  width: '100%',
  height: SIZES.lineHeight,
  backgroundColor: COLORS.border.light,
};

export const buttonAreaStyles = {
  width: '100%',
  minHeight: SPACING.buttonAreaMinHeight,
  padding: `${SPACING.buttonAreaPaddingTop} ${SPACING.buttonAreaPaddingHorizontal} ${SPACING.buttonAreaPaddingBottom} ${SPACING.buttonAreaPaddingHorizontal}`,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  gap: SPACING.buttonAreaGap,
  boxSizing: 'border-box',
};

