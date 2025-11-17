import React from 'react';
import { horizontalLineContainerStyles, horizontalLineStyles } from '../styles/commonStyles';
import { SPACING } from '../constants/designTokens';

const Divider = ({ noBottomPadding = false }) => {
  return (
    <div
      style={{
        ...horizontalLineContainerStyles,
        padding: noBottomPadding
          ? `${SPACING.linePaddingTop} ${SPACING.linePaddingHorizontal} 0px ${SPACING.linePaddingHorizontal}`
          : `${SPACING.linePaddingTop} ${SPACING.linePaddingHorizontal} ${SPACING.linePaddingBottom} ${SPACING.linePaddingHorizontal}`,
      }}
    >
      <div style={horizontalLineStyles} />
    </div>
  );
};

export default Divider;

