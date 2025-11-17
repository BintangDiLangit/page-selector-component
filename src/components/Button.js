import React, { useState } from 'react';
import { COLORS, SIZES } from '../constants/designTokens';

const Button = ({ 
  children, 
  onClick, 
  className = '',
  ...props 
}) => {
  const [isPressed, setIsPressed] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const getVariant = () => {
    if (isPressed) return 'pressed';
    if (isHovered) return 'hover';
    return 'default';
  };

  const variants = {
    default: {
      backgroundColor: COLORS.button.default,
      transform: 'scale(1)',
    },
    hover: {
      backgroundColor: COLORS.button.hover,
      transform: 'scale(1)',
    },
    pressed: {
      backgroundColor: COLORS.button.pressed,
      transform: 'scale(0.98)',
    },
  };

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
  };

  const styles = {
    width: SIZES.buttonWidth,
    height: SIZES.buttonHeight,
    borderRadius: SIZES.buttonBorderRadius,
    padding: '10px 20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    border: 'none',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '16px',
    fontWeight: 'normal',
    color: '#000000',
    transition: 'all 0s',
    outline: 'none',
    ...variants[getVariant()],
  };

  return (
    <button
      onClick={onClick}
      style={styles}
      className={className}
      {...handleInteraction}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;

