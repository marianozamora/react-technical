import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { propertyApi } from '@api/propertyApi';

vi.mock('@api/propertyApi');
vi.mock('@hooks/useUrlParams', () => ({
  useUrlParams: () => [
    {
      searchTerm: '',
      sortOption: 'price-asc',
      viewMode: 'grid',
      filters: {
        price: undefined,
        bedrooms: undefined,
        propertyType: undefined,
        location: undefined,
        area: undefined,
      },
    },
    vi.fn(),
  ],
}));

vi.mock('@features/PropertyMap', () => ({
  PropertyMap: ({ properties, onPropertySelect }: any) => (
    <div data-testid="property-map">
      <div>Map View</div>
      <div>Properties count: {properties.length}</div>
      <button onClick={() => onPropertySelect(properties[0])}>Select Property</button>
    </div>
  ),
}));

const mockPropertyApi = vi.mocked(propertyApi);

describe('App', () => {
  const mockProperties = [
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
    mockPropertyApi.getProperties.mockResolvedValue({
      data: mockProperties,
      total: mockProperties.length,
      page: 1,
    });
    mockPropertyApi.getLocations.mockResolvedValue([
      { id: 1, name: 'Centro', count: 15 },
      { id: 2, name: 'Salamanca', count: 8 },
    ]);
  });

  it('should render main layout and fetch properties', async () => {
    render(<App />);
    
    expect(screen.getByText('Property Explorer')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search by location or features...')).toBeInTheDocument();
    expect(screen.getByText('Loading properties...')).toBeInTheDocument();
    
    await waitFor(() => {
      expect(screen.getByText('2 properties found')).toBeInTheDocument();
    });
    
    expect(mockPropertyApi.getProperties).toHaveBeenCalledWith({
      page: 1,
      filters: {
        price: undefined,
        bedrooms: undefined,
        propertyType: undefined,
        location: undefined,
        area: undefined,
      },
      searchTerm: '',
      sortOption: 'price-asc',
    });
  });

  it('should handle view toggle between grid and map', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    await waitFor(() => {
      expect(screen.getByText('2 properties found')).toBeInTheDocument();
    });
    
    const gridButton = screen.getByRole('button', { name: '📊 Grid View' });
    const mapButton = screen.getByRole('button', { name: '🗺️ Map View' });
    
    expect(gridButton).toHaveClass('button--primary');
    expect(mapButton).toHaveClass('button--outline');
    
    await user.click(mapButton);
    expect(mapButton).toHaveClass('button--primary');
    expect(gridButton).toHaveClass('button--outline');
    expect(screen.getByTestId('property-map')).toBeInTheDocument();
    
    await user.click(gridButton);
    expect(gridButton).toHaveClass('button--primary');
    expect(screen.queryByTestId('property-map')).not.toBeInTheDocument();
  });

  it('should handle API errors', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    mockPropertyApi.getProperties.mockRejectedValue(new Error('API Error'));
    
    render(<App />);
    
    await waitFor(() => {
      expect(screen.getByText('Error loading properties: API Error')).toBeInTheDocument();
    });
    
    expect(consoleErrorSpy).toHaveBeenCalledWith('Error fetching properties:', expect.any(Error));
    consoleErrorSpy.mockRestore();
  });

  it('should handle empty results', async () => {
    mockPropertyApi.getProperties.mockResolvedValue({
      data: [],
      total: 0,
      page: 1,
    });
    
    render(<App />);
    await waitFor(() => {
      expect(screen.getByText('0 properties found')).toBeInTheDocument();
      expect(screen.getByText('No properties found matching your criteria.')).toBeInTheDocument();
    });
  });

  it('should handle search interactions', async () => {
    const user = userEvent.setup();
    render(<App />);
    
    await waitFor(() => {
      expect(mockPropertyApi.getProperties).toHaveBeenCalled();
    });
    
    const searchInput = screen.getByPlaceholderText('Search by location or features...');
    await user.type(searchInput, 'madrid');
    
    await waitFor(() => {
      expect(mockPropertyApi.getProperties).toHaveBeenCalledWith(
        expect.objectContaining({
          searchTerm: 'madrid'
        })
      );
    });
  });
});