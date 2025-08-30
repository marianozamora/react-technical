import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { PropertyItem } from './PropertyItem';
import { Property } from '@/types';

describe('PropertyItem', () => {
  const mockProperty: Property = {
    id: 1,
    image: 'https://example.com/property.jpg',
    price: 450000,
    location: 'Calle Gran Vía 28, Madrid',
    bedrooms: 2,
    area: 85,
    propertyType: 'Apartment',
    lat: 40.4197,
    lng: -3.7013,
    dateAdded: '2024-03-15',
    features: ['Parking', 'Metro', 'Balcony'],
  };

  it('should render property with all basic information', () => {
    render(<PropertyItem property={mockProperty} />);
    
    expect(screen.getByRole('img', { name: mockProperty.location })).toHaveAttribute('src', mockProperty.image);
    expect(screen.getByText('Apartment')).toBeInTheDocument();
    expect(screen.getByText('$450,000')).toBeInTheDocument();
    expect(screen.getByText('Calle Gran Vía 28, Madrid')).toBeInTheDocument();
    expect(screen.getByText('2 bed')).toBeInTheDocument();
    expect(screen.getByText('85 m²')).toBeInTheDocument();
  });

  it('should display features up to limit', () => {
    render(<PropertyItem property={mockProperty} />);
    
    expect(screen.getByText('Parking')).toBeInTheDocument();
    expect(screen.getByText('Metro')).toBeInTheDocument();
    expect(screen.getByText('Balcony')).toBeInTheDocument();
  });

  it('should handle properties with many features', () => {
    const propertyWithManyFeatures: Property = {
      ...mockProperty,
      features: ['Parking', 'Metro', 'Balcony', 'Gym', 'Pool', 'Terrace'],
    };
    
    render(<PropertyItem property={propertyWithManyFeatures} />);
    
    expect(screen.getByText('Parking')).toBeInTheDocument();
    expect(screen.getByText('Metro')).toBeInTheDocument();
    expect(screen.getByText('Balcony')).toBeInTheDocument();
    expect(screen.queryByText('Gym')).not.toBeInTheDocument();
  });

  it('should handle properties without features', () => {
    const propertyNoFeatures: Property = {
      ...mockProperty,
      features: [],
    };
    
    render(<PropertyItem property={propertyNoFeatures} />);
    expect(screen.queryByText('Parking')).not.toBeInTheDocument();
  });

  it('should format date correctly', () => {
    render(<PropertyItem property={mockProperty} />);
    const expectedDate = new Date('2024-03-15').toLocaleDateString();
    expect(screen.getByText(`Listed: ${expectedDate}`)).toBeInTheDocument();
  });

  it('should handle different property types and prices', () => {
    const houseProperty: Property = {
      ...mockProperty,
      propertyType: 'House',
      price: 1250000,
      bedrooms: 5,
      area: 500,
    };
    
    render(<PropertyItem property={houseProperty} />);
    expect(screen.getByText('House')).toBeInTheDocument();
    expect(screen.getByText('$1,250,000')).toBeInTheDocument();
    expect(screen.getByText('5 bed')).toBeInTheDocument();
    expect(screen.getByText('500 m²')).toBeInTheDocument();
  });
});