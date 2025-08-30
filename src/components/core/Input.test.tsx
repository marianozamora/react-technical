import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Input } from './Input';

describe('Input', () => {
  it('should render with default props and placeholder', () => {
    render(<Input placeholder="Enter text" />);
    const input = screen.getByRole('textbox');
    
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('type', 'text');
    expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument();
  });

  it('should render label and required indicator', () => {
    render(<Input label="Required Field" required />);
    expect(screen.getByText('Required Field')).toBeInTheDocument();
    expect(screen.getByText('*')).toBeInTheDocument();
    expect(screen.getByRole('textbox')).toBeRequired();
  });

  it('should handle value changes', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Input onChange={handleChange} />);
    
    await user.type(screen.getByRole('textbox'), 'test');
    expect(handleChange).toHaveBeenCalledTimes(4);
  });

  it('should handle error and helper text', () => {
    const { rerender } = render(<Input error="Error message" helperText="Help text" />);
    expect(screen.getByText('Error message')).toBeInTheDocument();
    expect(screen.queryByText('Help text')).not.toBeInTheDocument();
    expect(screen.getByRole('textbox')).toHaveClass('input--error');
    
    rerender(<Input helperText="Help text" />);
    expect(screen.getByText('Help text')).toBeInTheDocument();
  });

  it('should handle disabled state', () => {
    render(<Input disabled />);
    const input = screen.getByRole('textbox');
    
    expect(input).toBeDisabled();
    expect(input).toHaveClass('input--disabled');
  });

  it('should forward props and ref', () => {
    const ref = vi.fn();
    render(<Input ref={ref} className="custom" containerClassName="container" data-testid="test" maxLength={10} type="email" />);
    const input = screen.getByRole('textbox');
    
    expect(input).toHaveClass('custom');
    expect(input).toHaveAttribute('data-testid', 'test');
    expect(input).toHaveAttribute('maxLength', '10');
    expect(input).toHaveAttribute('type', 'email');
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});