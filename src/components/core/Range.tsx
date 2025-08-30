import { forwardRef, InputHTMLAttributes, ChangeEvent } from 'react';
import './Range.css';

export interface RangeProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange'> {
  label?: string;
  min?: number;
  max?: number;
  step?: number;
  value: number;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  helperText?: string;
  showValue?: boolean;
  formatValue?: (value: number) => string | number;
  containerClassName?: string;
}

export const Range = forwardRef<HTMLInputElement, RangeProps>(({ 
  label,
  min = 0,
  max = 100,
  step = 1,
  value,
  onChange,
  error,
  helperText,
  disabled = false,
  required = false,
  showValue = true,
  formatValue = (val) => val,
  className = '',
  containerClassName = '',
  ...props 
}, ref) => {
  const rangeClasses = [
    'range',
    error && 'range--error',
    disabled && 'range--disabled',
    className
  ].filter(Boolean).join(' ');

  const containerClasses = [
    'range-container',
    containerClassName
  ].filter(Boolean).join(' ');

  return (
    <div className={containerClasses}>
      {label && (
        <div className="range__header">
          <label className="range__label">
            {label}
            {required && <span className="range__required">*</span>}
          </label>
          {showValue && (
            <span className="range__value">{formatValue(value)}</span>
          )}
        </div>
      )}
      <input
        ref={ref}
        type="range"
        className={rangeClasses}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        disabled={disabled}
        required={required}
        {...props}
      />
      <div className="range__labels">
        <span className="range__label-min">{formatValue(min)}</span>
        <span className="range__label-max">{formatValue(max)}</span>
      </div>
      {error && <span className="range__error">{error}</span>}
      {helperText && !error && <span className="range__helper">{helperText}</span>}
    </div>
  );
});

Range.displayName = 'Range';