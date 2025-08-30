import type { Meta, StoryObj } from '@storybook/react';
import { PropertyList } from './PropertyList';
import type { Property } from '@/types';

const sampleProperties: Property[] = [
  {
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
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop',
    price: 1200000,
    location: 'Residential Area, Suburbs',
    bedrooms: 4,
    area: 180,
    propertyType: 'house',
    lat: 40.7589,
    lng: -73.9851,
    dateAdded: '2024-01-10',
    features: ['garden', 'garage', 'fireplace'],
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=400&h=300&fit=crop',
    price: 950000,
    location: 'Waterfront, Marina District',
    bedrooms: 2,
    area: 95,
    propertyType: 'condo',
    lat: 40.7505,
    lng: -73.9934,
    dateAdded: '2024-01-20',
    features: ['balcony', 'concierge', 'spa'],
  },
];

const meta: Meta<typeof PropertyList> = {
  title: 'Features/PropertyList',
  component: PropertyList,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'A responsive grid list of property items with loading, error, and empty states.',
      },
    },
  },
  tags: ['autodocs'],
  argTypes: {
    loading: {
      control: 'boolean',
    },
    error: {
      control: 'text',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    properties: sampleProperties,
    loading: false,
    error: null,
  },
};

export const Loading: Story = {
  args: {
    properties: [],
    loading: true,
    error: null,
  },
};

export const Error: Story = {
  args: {
    properties: [],
    loading: false,
    error: 'Failed to load properties. Please try again.',
  },
};

export const Empty: Story = {
  args: {
    properties: [],
    loading: false,
    error: null,
  },
};

export const SingleProperty: Story = {
  args: {
    properties: [sampleProperties[0]],
    loading: false,
    error: null,
  },
};

export const ManyProperties: Story = {
  args: {
    properties: [
      ...sampleProperties,
      {
        id: 4,
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=300&fit=crop',
        price: 450000,
        location: 'Artist Quarter, Central',
        bedrooms: 1,
        area: 45,
        propertyType: 'studio',
        lat: 40.7282,
        lng: -73.9942,
        dateAdded: '2024-01-25',
        features: ['parking', 'bike storage'],
      },
      {
        id: 5,
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=400&h=300&fit=crop',
        price: 2100000,
        location: 'Luxury District, Upper East',
        bedrooms: 5,
        area: 280,
        propertyType: 'penthouse',
        lat: 40.7831,
        lng: -73.9712,
        dateAdded: '2024-01-05',
        features: ['terrace', 'doorman', 'wine cellar', 'office'],
      },
    ],
    loading: false,
    error: null,
  },
};