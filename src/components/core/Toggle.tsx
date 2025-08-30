import { forwardRef, InputHTMLAttributes, ReactNode, ChangeEvent } from 'react';
import './Toggle.css';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange' | 'size'> {
  children?: ReactNode;
  checked?: boolean;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  size?: 'small' | 'medium' | 'large';
}

export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(({ 
  children,
  checked = false,
  onChange,
  disabled = false,
  size = 'medium',
  className = '',
  ...props 
}, ref) => {
  const toggleClasses = [
    'toggle',
    `toggle--${size}`,
    disabled && 'toggle--disabled',
    className
  ].filter(Boolean).join(' ');

  return (
    <label className={toggleClasses}>
      <input
        ref={ref}
        type="checkbox"
        className="toggle__input"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        {...props}
      />
      <span className="toggle__slider">
        <span className="toggle__thumb"></span>
      </span>
      {children && <span className="toggle__label">{children}</span>}
    </label>
  );
});

Toggle.displayName = 'Toggle';