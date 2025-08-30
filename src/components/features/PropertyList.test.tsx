import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PropertyList } from './PropertyList';
import { Property } from '@/types';

Object.defineProperty(window, 'location', {
  value: { reload: vi.fn() },
  writable: true,
});

describe('PropertyList', () => {
  const mockProperties: Property[] = [
    {
      id: 1,
      image: 'https://example.com/property1.jpg',
      price: 450000,
      location: 'Calle Gran Vía 28, Madrid',
      bedrooms: 2,
      area: 85,
      propertyType: 'Apartment',
      lat: 40.4197,
      lng: -3.7013,
      dateAdded: '2024-03-15',
      features: ['Parking', 'Metro'],
    },
    {
      id: 2,
      image: 'https://example.com/property2.jpg',
      price: 750000,
      location: 'Calle Serrano 43, Madrid',
      bedrooms: 3,
      area: 120,
      propertyType: 'House',
      lat: 40.4279,
      lng: -3.6885,
      dateAdded: '2024-03-14',
      features: ['Garage', 'Garden'],
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('should render loading state', () => {
    render(<PropertyList properties={[]} loading={true} error={null} />);
    
    expect(screen.getByText('Loading properties...')).toBeInTheDocument();
  });

  it('should render error state with try again functionality', async () => {
    const user = userEvent.setup();
    const reloadSpy = vi.spyOn(window.location, 'reload').mockImplementation(() => {});
    
    render(<PropertyList properties={[]} loading={false} error="Network error" />);
    
    expect(screen.getByText('Error loading properties: Network error')).toBeInTheDocument();
    
    const tryAgainButton = screen.getByRole('button', { name: 'Try Again' });
    await user.click(tryAgainButton);
    expect(reloadSpy).toHaveBeenCalledTimes(1);
    
    reloadSpy.mockRestore();
  });

  it('should render empty state for no properties', () => {
    render(<PropertyList properties={[]} loading={false} error={null} />);
    expect(screen.getByText('No properties found matching your criteria.')).toBeInTheDocument();
  });

  it('should handle undefined properties', () => {
    render(<PropertyList properties={undefined as any} loading={false} error={null} />);
    expect(screen.getByText('No properties found matching your criteria.')).toBeInTheDocument();
  });

  it('should render properties list', () => {
    render(<PropertyList properties={mockProperties} loading={false} error={null} />);
    
    expect(screen.getByText('$450,000')).toBeInTheDocument();
    expect(screen.getByText('$750,000')).toBeInTheDocument();
    expect(screen.getByText('Calle Gran Vía 28, Madrid')).toBeInTheDocument();
    expect(screen.getByText('Calle Serrano 43, Madrid')).toBeInTheDocument();
  });

  it('should prioritize loading over error and content', () => {
    render(<PropertyList properties={mockProperties} loading={true} error="Some error" />);
    
    expect(screen.getByText('Loading properties...')).toBeInTheDocument();
    expect(screen.queryByText('Some error')).not.toBeInTheDocument();
    expect(screen.queryByText('$450,000')).not.toBeInTheDocument();
  });
});