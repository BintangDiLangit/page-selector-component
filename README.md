# Page Selector Component

A modern, accessible React component for selecting multiple pages with a clean and intuitive user interface. Built with React and styled using design tokens for consistency and maintainability.

## Features

- ✅ **Interactive Checkboxes**: Custom checkbox component with hover, pressed, and checked states
- ✅ **Select All Functionality**: Toggle all pages with a single click
- ✅ **Individual Page Selection**: Select or deselect individual pages
- ✅ **Accessible**: Keyboard navigation support and ARIA attributes
- ✅ **Responsive Design**: Clean, modern UI with consistent spacing and typography
- ✅ **Design Token System**: Centralized design values for easy customization
- ✅ **Reusable Components**: Modular component architecture

## Project Structure

```
page-selector-component/
├── public/
│   └── check.svg              # Checkmark icon
├── src/
│   ├── components/
│   │   ├── Button.js         # Reusable button component
│   │   ├── Checkbox.js       # Custom checkbox component
│   │   ├── Divider.js        # Horizontal divider component
│   │   └── PageItem.js       # Page item with checkbox
│   ├── constants/
│   │   └── designTokens.js   # Design tokens (colors, spacing, sizes)
│   ├── styles/
│   │   └── commonStyles.js   # Reusable style objects
│   ├── App.js                # Main page selection component
│   └── index.js              # Application entry point
└── package.json
```

## Components

### PageSelectionComponent

The main component that manages page selection state and renders the UI.

**Props:** None (manages internal state)

**Usage:**
```jsx
import PageSelectionComponent from './App';

function App() {
  return <PageSelectionComponent />;
}
```

### Button

A reusable button component with interactive states (default, hover, pressed).

**Props:**
- `children` (ReactNode): Button content
- `onClick` (Function): Click handler
- `className` (string, optional): Additional CSS classes
- `...props`: Other button props

**Usage:**
```jsx
import Button from './components/Button';

<Button onClick={handleClick}>
  Done
</Button>
```

### Checkbox

A custom checkbox component with multiple states and keyboard support.

**Props:**
- `checked` (boolean, default: false): Checked state
- `indeterminate` (boolean, default: false): Indeterminate state
- `onChange` (Function): Change handler, receives new checked state
- `className` (string, optional): Additional CSS classes
- `...props`: Other div props

**Usage:**
```jsx
import Checkbox from './components/Checkbox';

<Checkbox 
  checked={isChecked} 
  onChange={(checked) => setIsChecked(checked)} 
/>
```

### PageItem

A page item component that combines a label with a checkbox.

**Props:**
- `label` (string): Page label text
- `checked` (boolean): Checkbox checked state
- `onClick` (Function): Click handler
- `noBottomPadding` (boolean, default: false): Remove bottom padding

**Usage:**
```jsx
import PageItem from './components/PageItem';

<PageItem 
  label="Page 1" 
  checked={true} 
  onClick={handleToggle} 
/>
```

### Divider

A horizontal divider component for separating sections.

**Props:**
- `noBottomPadding` (boolean, default: false): Remove bottom padding

**Usage:**
```jsx
import Divider from './components/Divider';

<Divider />
```

## Design Tokens

All design values are centralized in `src/constants/designTokens.js`:

### Colors
- Background colors (primary, secondary)
- Border colors (light, gray, grayHover)
- Text colors
- Button colors (default, hover, pressed)
- Checkbox colors (checked, checkedPressed)

### Spacing
- Container padding
- Item padding (top, bottom, left, right)
- Line padding
- Button area padding

### Sizes
- Container dimensions
- Item dimensions
- Checkbox dimensions
- Button dimensions
- Border radius values

### Typography
- Font family (Montserrat)
- Font size
- Font weight
- Line height
- Letter spacing

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd page-selector-component
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open at [http://localhost:3000](http://localhost:3000)

## Available Scripts

### `npm start`

Runs the app in development mode. Open [http://localhost:3000](http://localhost:3000) to view it in your browser. The page will reload when you make changes.

### `npm test`

Launches the test runner in interactive watch mode.

### `npm run build`

Builds the app for production to the `build` folder. The build is optimized and minified for best performance.

### `npm run eject`

**Note: This is a one-way operation!** Ejects from Create React App, giving you full control over the build configuration.

## Customization

### Modifying Colors

Edit `src/constants/designTokens.js`:

```javascript
export const COLORS = {
  background: {
    primary: '#FFFFFF',
    secondary: '#F5F5F5',
  },
  // ... modify other colors
};
```

### Modifying Spacing

Adjust spacing values in `src/constants/designTokens.js`:

```javascript
export const SPACING = {
  itemPaddingLeft: '22px',
  itemPaddingRight: '15px',
  // ... modify other spacing values
};
```

### Modifying Component Styles

Edit the style objects in `src/styles/commonStyles.js` or modify individual component styles directly.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Technologies Used

- **React** 19.2.0
- **React DOM** 19.2.0
- **Create React App** 5.0.1

## License

This project is private and not licensed for public use.
