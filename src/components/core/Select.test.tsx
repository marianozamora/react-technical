import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './Select';

describe('Select', () => {
  const mockOptions = [
    { value: 'option1', label: 'Option 1' },
    { value: 'option2', label: 'Option 2' },
    { value: 'option3', label: 'Option 3' },
  ];

  it('should render with options and placeholder', () => {
    render(<Select options={mockOptions} placeholder="Choose one" />);
    
    expect(screen.getByRole('combobox')).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Choose one' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Option 1' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Option 2' })).toBeInTheDocument();
    expect(screen.getByRole('option', { name: 'Option 3' })).toBeInTheDocument();
  });

  it('should handle label and required indicator', () => {
    render(<Select options={mockOptions} label="Required Field" required />);
    expect(screen.getByText('Required Field')).toBeInTheDocument();
    expect(screen.getByText('*')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toBeRequired();
  });

  it('should handle value selection and changes', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Select options={mockOptions} onChange={handleChange} value="option2" />);
    
    const select = screen.getByRole('combobox') as HTMLSelectElement;
    expect(select.value).toBe('option2');
    
    await user.selectOptions(select, 'option3');
    expect(handleChange).toHaveBeenCalled();
  });

  it('should handle error and helper text', () => {
    const { rerender } = render(<Select options={mockOptions} error="Error message" helperText="Help text" />);
    expect(screen.getByText('Error message')).toBeInTheDocument();
    expect(screen.queryByText('Help text')).not.toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveClass('select--error');
    
    rerender(<Select options={mockOptions} helperText="Help text" />);
    expect(screen.getByText('Help text')).toBeInTheDocument();
  });

  it('should handle disabled state', () => {
    render(<Select options={mockOptions} disabled />);
    const select = screen.getByRole('combobox');
    
    expect(select).toBeDisabled();
    expect(select).toHaveClass('select--disabled');
  });

  it('should forward props and ref', () => {
    const ref = vi.fn();
    render(<Select options={mockOptions} ref={ref} className="custom" data-testid="test" />);
    const select = screen.getByRole('combobox');
    
    expect(select).toHaveClass('custom');
    expect(select).toHaveAttribute('data-testid', 'test');
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLSelectElement));
  });
});