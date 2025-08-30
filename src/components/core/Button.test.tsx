import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Button } from './Button';

describe('Button', () => {
  it('should render with children and apply default classes', () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole('button', { name: 'Click me' });
    expect(button).toBeInTheDocument();
    expect(button).toHaveClass('button', 'button--primary', 'button--medium');
  });

  it('should handle variants and sizes', () => {
    const { rerender } = render(<Button variant="outline" size="large">Test</Button>);
    expect(screen.getByRole('button')).toHaveClass('button--outline', 'button--large');
    
    rerender(<Button variant="ghost" size="small">Test</Button>);
    expect(screen.getByRole('button')).toHaveClass('button--ghost', 'button--small');
  });

  it('should handle disabled and loading states', () => {
    const handleClick = vi.fn();
    const { rerender } = render(<Button disabled onClick={handleClick}>Disabled</Button>);
    
    let button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveClass('button--disabled');
    fireEvent.click(button);
    expect(handleClick).not.toHaveBeenCalled();
    
    rerender(<Button loading onClick={handleClick}>Loading</Button>);
    button = screen.getByRole('button');
    expect(button).toBeDisabled();
    expect(button).toHaveClass('button--loading');
    expect(button.querySelector('.button__spinner')).toBeInTheDocument();
  });

  it('should handle click events', () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Clickable</Button>);
    
    fireEvent.click(screen.getByRole('button'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('should forward props and ref', () => {
    const ref = vi.fn();
    render(<Button ref={ref} className="custom" type="submit" data-testid="test">Test</Button>);
    const button = screen.getByRole('button');
    
    expect(button).toHaveClass('custom');
    expect(button).toHaveAttribute('type', 'submit');
    expect(button).toHaveAttribute('data-testid', 'test');
    expect(ref).toHaveBeenCalledWith(expect.any(HTMLButtonElement));
  });
});