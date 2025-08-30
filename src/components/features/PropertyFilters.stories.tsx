import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { PropertyFilters } from './PropertyFilters';
import type { Filters } from '@/types';

const meta: Meta<typeof PropertyFilters> = {
  title: 'Features/PropertyFilters',
  component: PropertyFilters,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Property filtering component with price range, bedrooms, property type, location, and area filters.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story: any) => (
      <div style={{ width: '300px', margin: '20px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    setFilters: { action: 'filters changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args: any) => {
    const [filters, setFilters] = useState<Filters>({});
    return <PropertyFilters {...args} filters={filters} setFilters={setFilters} />;
  },
  args: {},
};

export const WithFiltersApplied: Story = {
  render: (args: any) => {
    const [filters, setFilters] = useState<Filters>({
      price: '500000',
      bedrooms: '3',
      propertyType: 'apartment',
      location: 'downtown',
      area: '100',
    });
    return <PropertyFilters {...args} filters={filters} setFilters={setFilters} />;
  },
  args: {},
};

export const PriceOnly: Story = {
  render: (args: any) => {
    const [filters, setFilters] = useState<Filters>({ price: '750000' });
    return <PropertyFilters {...args} filters={filters} setFilters={setFilters} />;
  },
  args: {},
};

export const BedroomsAndType: Story = {
  render: (args: any) => {
    const [filters, setFilters] = useState<Filters>({ bedrooms: '2', propertyType: 'condo' });
    return <PropertyFilters {...args} filters={filters} setFilters={setFilters} />;
  },
  args: {},
};