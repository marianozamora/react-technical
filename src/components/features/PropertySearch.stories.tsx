import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { PropertySearchAndSort } from './PropertySearch';

const meta: Meta<typeof PropertySearchAndSort> = {
  title: 'Features/PropertySearchAndSort',
  component: PropertySearchAndSort,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'Search and sort component for properties with real-time filtering and sorting options.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story: any) => (
      <div style={{ width: '600px', margin: '20px' }}>
        <Story />
      </div>
    ),
  ],
  argTypes: {
    setSearchTerm: { action: 'search term changed' },
    setSortOption: { action: 'sort option changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args: any) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('price-asc');
    return <PropertySearchAndSort {...args} searchTerm={searchTerm} sortOption={sortOption} setSearchTerm={setSearchTerm} setSortOption={setSortOption} />;
  },
  args: {},
};

export const WithSearchTerm: Story = {
  render: (args: any) => {
    const [searchTerm, setSearchTerm] = useState('downtown apartment');
    const [sortOption, setSortOption] = useState('price-desc');
    return <PropertySearchAndSort {...args} searchTerm={searchTerm} sortOption={sortOption} setSearchTerm={setSearchTerm} setSortOption={setSortOption} />;
  },
  args: {},
};

export const SortByDate: Story = {
  render: (args: any) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('date-desc');
    return <PropertySearchAndSort {...args} searchTerm={searchTerm} sortOption={sortOption} setSearchTerm={setSearchTerm} setSortOption={setSortOption} />;
  },
  args: {},
};

export const SortByArea: Story = {
  render: (args: any) => {
    const [searchTerm, setSearchTerm] = useState('luxury');
    const [sortOption, setSortOption] = useState('area-desc');
    return <PropertySearchAndSort {...args} searchTerm={searchTerm} sortOption={sortOption} setSearchTerm={setSearchTerm} setSortOption={setSortOption} />;
  },
  args: {},
};