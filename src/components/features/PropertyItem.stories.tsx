import type { Meta, StoryObj } from '@storybook/react';
import { PropertyItem } from './PropertyItem';
import type { Property } from '@/types';

const sampleProperty: Property = {
  id: 1,
  image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=400&h=300&fit=crop',
  price: 750000,
  location: 'Downtown, City Center',
  bedrooms: 3,
  area: 120,
  propertyType: 'apartment',
  lat: 40.7128,
  lng: -74.0060,
  dateAdded: '2024-01-15',
  features: ['parking', 'balcony', 'gym', 'pool'],
};

const meta: Meta<typeof PropertyItem> = {
  title: 'Features/PropertyItem',
  component: PropertyItem,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A property card component displaying property information including image, price, location, and features.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story: any) => (
      <div style={{ width: '320px', margin: '20px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    property: sampleProperty,
  },
};

export const Apartment: Story = {
  args: {
    property: {
      ...sampleProperty,
      propertyType: 'apartment',
      price: 650000,
      location: 'Modern Complex, Downtown',
      bedrooms: 2,
      area: 95,
      features: ['parking', 'gym', 'concierge'],
    },
  },
};

export const House: Story = {
  args: {
    property: {
      ...sampleProperty,
      propertyType: 'house',
      price: 1200000,
      location: 'Residential Area, Suburbs',
      bedrooms: 4,
      area: 180,
      features: ['garden', 'garage', 'fireplace', 'basement'],
      image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop',
    },
  },
};

export const Luxury: Story = {
  args: {
    property: {
      ...sampleProperty,
      propertyType: 'condo',
      price: 2500000,
      location: 'Luxury Tower, Manhattan',
      bedrooms: 5,
      area: 250,
      features: ['concierge', 'spa', 'rooftop', 'valet', 'wine cellar'],
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
    },
  },
};

export const Studio: Story = {
  args: {
    property: {
      ...sampleProperty,
      propertyType: 'studio',
      price: 450000,
      location: 'Artist Quarter, Central',
      bedrooms: 1,
      area: 45,
      features: ['parking', 'bike storage'],
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
    },
  },
};