import React from 'react';
import Checkbox from './Checkbox';
import { itemStyles, textStyles } from '../styles/commonStyles';
import { SPACING } from '../constants/designTokens';

const PageItem = ({ label, checked, onClick, noBottomPadding = false }) => {
  return (
    <div
      style={{
        ...itemStyles,
        padding: noBottomPadding
          ? `${SPACING.itemPaddingTop} ${SPACING.itemPaddingRight} 0px ${SPACING.itemPaddingLeft}`
          : `${SPACING.itemPaddingTop} ${SPACING.itemPaddingRight} ${SPACING.itemPaddingBottom} ${SPACING.itemPaddingLeft}`,
      }}
      onClick={onClick}
    >
      <span style={textStyles}>{label}</span>
      <Checkbox checked={checked} onChange={onClick} />
    </div>
  );
};

export default PageItem;

