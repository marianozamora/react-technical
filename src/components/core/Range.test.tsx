import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Range } from './Range';

describe('Range', () => {
  const defaultProps = {
    value: 50,
    onChange: vi.fn(),
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render with default props', () => {
    render(<Range {...defaultProps} />);
    const input = screen.getByRole('slider');
    
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('min', '0');
    expect(input).toHaveAttribute('max', '100');
    expect(input).toHaveAttribute('value', '50');
  });

  it('should handle custom props and label', () => {
    render(<Range {...defaultProps} min={10} max={200} step={5} value={100} label="Price Range" required />);
    const input = screen.getByRole('slider');
    
    expect(input).toHaveAttribute('min', '10');
    expect(input).toHaveAttribute('max', '200');
    expect(input).toHaveAttribute('step', '5');
    expect(input).toHaveAttribute('value', '100');
    expect(screen.getByText('Price Range')).toBeInTheDocument();
    expect(screen.getByText('*')).toBeInTheDocument();
  });

  it('should handle value formatting', () => {
    const formatValue = (val: number) => `$${val.toLocaleString()}`;
    render(<Range {...defaultProps} value={5000} formatValue={formatValue} />);
    
    const input = screen.getByRole('slider');
    expect(input).toHaveAttribute('value', '5000');
  });

  it('should handle disabled and error states', () => {
    const { rerender } = render(<Range {...defaultProps} disabled />);
    let input = screen.getByRole('slider');
    
    expect(input).toBeDisabled();
    expect(input).toHaveClass('range--disabled');
    
    rerender(<Range {...defaultProps} error="Invalid range" />);
    input = screen.getByRole('slider');
    expect(input).toHaveClass('range--error');
    expect(screen.getByText('Invalid range')).toBeInTheDocument();
  });

  it('should handle onChange events', () => {
    const handleChange = vi.fn();
    render(<Range {...defaultProps} onChange={handleChange} />);
    
    const input = screen.getByRole('slider');
    fireEvent.change(input, { target: { value: '75' } });
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('should forward props and ref', () => {
    const ref = vi.fn();
    render(<Range {...defaultProps} ref={ref} className="custom" data-testid="test" />);
    const input = screen.getByRole('slider');
    
    expect(input).toHaveClass('custom');
    expect(input).toHaveAttribute('data-testid', 'test');
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});