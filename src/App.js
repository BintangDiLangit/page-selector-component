import React, { useState } from 'react';
import Button from './components/Button';
import PageItem from './components/PageItem';
import Divider from './components/Divider';
import { COLORS, SPACING } from './constants/designTokens';
import { containerStyles, buttonAreaStyles } from './styles/commonStyles';

const PageSelectionComponent = () => {
  const [pages, setPages] = useState([
    { id: 1, name: 'Page 1', selected: false },
    { id: 2, name: 'Page 2', selected: true },
    { id: 3, name: 'Page 3', selected: true },
    { id: 4, name: 'Page 4', selected: true }
  ]);

  const allSelected = pages.every(page => page.selected);

  const toggleAllPages = () => {
    setPages(pages.map(page => ({ ...page, selected: !allSelected })));
  };

  const togglePage = (id) => {
    setPages(pages.map(page => 
      page.id === id ? { ...page, selected: !page.selected } : page
    ));
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      backgroundColor: COLORS.background.secondary, 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      padding: '32px' 
    }}>
      <div style={containerStyles}>
        <PageItem
          label="All pages"
          checked={allSelected}
          onClick={toggleAllPages}
          noBottomPadding
        />

        <Divider />

        {pages.map((page) => (
          <PageItem
            key={page.id}
            label={page.name}
            checked={page.selected}
            onClick={() => togglePage(page.id)}
          />
        ))}

        <Divider noBottomPadding />

        <div style={{
          ...buttonAreaStyles,
          padding: `${SPACING.buttonAreaPaddingTop} ${SPACING.buttonAreaPaddingHorizontal} 0px ${SPACING.buttonAreaPaddingHorizontal}`,
        }}>
          <Button onClick={() => {}}>
            Done
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PageSelectionComponent;