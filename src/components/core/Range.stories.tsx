import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Range } from './Range';

const meta: Meta<typeof Range> = {
  title: 'Core/Range',
  component: Range,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    min: {
      control: 'number',
    },
    max: {
      control: 'number',
    },
    value: {
      control: 'number',
    },
    disabled: {
      control: 'boolean',
    },
    onChange: { action: 'changed' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args: any) => {
    const [value, setValue] = useState(50);
    return <Range {...args} value={value} onChange={(e) => setValue(Number(e.target.value))} />;
  },
  args: {
    min: 0,
    max: 100,
  },
};

export const WithLabel: Story = {
  render: (args: any) => {
    const [value, setValue] = useState(500000);
    return <Range {...args} value={value} onChange={(e) => setValue(Number(e.target.value))} />;
  },
  args: {
    label: 'Price Range',
    min: 0,
    max: 1000000,
  },
};

export const PriceRange: Story = {
  render: (args: any) => {
    const [value, setValue] = useState(750000);
    return <Range {...args} value={value} onChange={(e) => setValue(Number(e.target.value))} />;
  },
  args: {
    label: 'Property Price',
    min: 100000,
    max: 2000000,
  },
};

export const AreaRange: Story = {
  render: (args: any) => {
    const [value, setValue] = useState(150);
    return <Range {...args} value={value} onChange={(e) => setValue(Number(e.target.value))} />;
  },
  args: {
    label: 'Area (m²)',
    min: 20,
    max: 500,
    formatValue: (val: number) => `${val} m²`,
  },
};

export const WithCustomFormat: Story = {
  render: (args: any) => {
    const [value, setValue] = useState(750000);
    return <Range {...args} value={value} onChange={(e) => setValue(Number(e.target.value))} />;
  },
  args: {
    label: 'Property Price',
    min: 100000,
    max: 2000000,
    step: 10000,
    formatValue: (val: number) => `$${(val / 1000).toFixed(0)}k`,
  },
};

export const WithError: Story = {
  render: (args: any) => {
    const [value, setValue] = useState(10);
    return <Range {...args} value={value} onChange={(e) => setValue(Number(e.target.value))} />;
  },
  args: {
    label: 'Budget Range',
    min: 0,
    max: 100,
    error: 'Value too low for this category',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Range',
    min: 0,
    max: 100,
    value: 25,
    disabled: true,
  },
};