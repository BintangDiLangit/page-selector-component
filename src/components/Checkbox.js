import React, { useState } from 'react';
import { COLORS, SIZES } from '../constants/designTokens';

const Checkbox = ({ 
  checked = false,
  indeterminate = false,
  onChange,
  className = '',
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleInteraction = {
    onMouseDown: (e) => {
      setIsPressed(true);
      props.onMouseDown?.(e);
    },
    onMouseUp: (e) => {
      setIsPressed(false);
      props.onMouseUp?.(e);
    },
    onMouseLeave: (e) => {
      setIsPressed(false);
      setIsHovered(false);
      props.onMouseLeave?.(e);
    },
    onMouseEnter: (e) => {
      setIsHovered(true);
      props.onMouseEnter?.(e);
    },
    onClick: (e) => {
      e.stopPropagation();
      onChange?.(!checked);
      props.onClick?.(e);
    },
  };

  const getState = () => {
    if (isPressed) return 'pressed';
    if (isHovered) return 'hover';
    return 'default';
  };

  const getCheckboxStyles = () => {
    const state = getState();
    const base = {
      width: SIZES.checkboxSize,
      height: SIZES.checkboxSize,
      borderRadius: SIZES.checkboxBorderRadius,
    };

    if (checked) {
      const styles = {
        default: { ...base, backgroundColor: COLORS.checkbox.checked, border: '1px solid', borderColor: COLORS.checkbox.checked, transform: 'scale(1)' },
        hover: { ...base, backgroundColor: COLORS.checkbox.checked, border: '1px solid', borderColor: COLORS.checkbox.checked, transform: 'scale(1)' },
        pressed: { ...base, backgroundColor: COLORS.checkbox.checkedPressed, border: '3px solid', borderColor: COLORS.checkbox.checkedPressed, transform: 'scale(0.95)' },
      };
      return styles[state];
    }

    const styles = {
      default: { ...base, backgroundColor: COLORS.background.primary, border: '1px solid', borderColor: COLORS.border.gray, transform: 'scale(1)' },
      hover: { ...base, backgroundColor: COLORS.background.primary, border: '1px solid', borderColor: COLORS.border.grayHover, transform: 'scale(1)' },
      pressed: { ...base, backgroundColor: COLORS.background.primary, border: '3px solid', borderColor: COLORS.border.gray, transform: 'scale(0.95)' },
    };
    return styles[state];
  };

  const containerStyle = {
    width: SIZES.checkboxContainer,
    height: SIZES.checkboxContainer,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    outline: 'none',
    flexShrink: 0,
  };

  const checkboxStyle = {
    ...getCheckboxStyles(),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0s',
    boxSizing: 'border-box',
  };

  return (
    <div
      style={containerStyle}
      className={className}
      role="checkbox"
      aria-checked={checked ? 'true' : 'false'}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleInteraction.onClick(e);
        }
      }}
      {...handleInteraction}
      {...props}
    >
      <div style={checkboxStyle}>
        {checked && !indeterminate && (
          <svg 
            width="17" 
            height="13" 
            viewBox="0 0 17 13" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            style={{ 
              display: 'block',
            }}
          >
            <path 
              d="M0.500008 6.572L6.0488 11.5072C6.06926 11.5254 6.10056 11.5237 6.11899 11.5035L16.14 0.5" 
              stroke="#FFFFFF" 
              strokeLinecap="round"
            />
          </svg>
        )}
        {indeterminate && (
          <div style={{
            width: '10px',
            height: '2px',
            backgroundColor: COLORS.checkbox.checked,
            borderRadius: '1px',
          }} />
        )}
      </div>
    </div>
  );
};

export default Checkbox;
