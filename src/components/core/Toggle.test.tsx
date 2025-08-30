import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Toggle } from './Toggle';

describe('Toggle', () => {
  it('should render and handle default state', () => {
    render(<Toggle />);
    const input = screen.getByRole('checkbox');
    
    expect(input).toBeInTheDocument();
    expect(input).not.toBeChecked();
    expect(input.closest('.toggle')).toHaveClass('toggle--medium');
  });

  it('should handle checked state and sizes', () => {
    const { rerender } = render(<Toggle checked size="small" />);
    let input = screen.getByRole('checkbox');
    expect(input).toBeChecked();
    expect(input.closest('.toggle')).toHaveClass('toggle--small');
    
    rerender(<Toggle checked={false} size="large" />);
    input = screen.getByRole('checkbox');
    expect(input).not.toBeChecked();
    expect(input.closest('.toggle')).toHaveClass('toggle--large');
  });

  it('should handle disabled state and prevent interaction', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Toggle disabled onChange={handleChange} />);
    
    const input = screen.getByRole('checkbox');
    expect(input).toBeDisabled();
    expect(input.closest('.toggle')).toHaveClass('toggle--disabled');
    
    await user.click(input);
    expect(handleChange).not.toHaveBeenCalled();
  });

  it('should handle onChange events', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<Toggle onChange={handleChange} />);
    
    const input = screen.getByRole('checkbox');
    await user.click(input);
    
    expect(handleChange).toHaveBeenCalled();
  });

  it('should render with label and forward props', () => {
    const ref = vi.fn();
    render(<Toggle ref={ref} className="custom" name="test">Enable notifications</Toggle>);
    
    const input = screen.getByRole('checkbox');
    expect(screen.getByText('Enable notifications')).toBeInTheDocument();
    expect(input.closest('.toggle')).toHaveClass('custom');
    expect(input).toHaveAttribute('name', 'test');
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLInputElement));
  });
});