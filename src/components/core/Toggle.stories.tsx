import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Toggle } from './Toggle';

const meta: Meta<typeof Toggle> = {
  title: 'Core/Toggle',
  component: Toggle,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    checked: {
      control: 'boolean',
    },
    disabled: {
      control: 'boolean',
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
    },
    onChange: { action: 'toggled' },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args: any) => {
    const [checked, setChecked] = useState(false);
    return <Toggle {...args} checked={checked} onChange={(e) => setChecked(e.target.checked)} />;
  },
  args: {},
};

export const WithLabel: Story = {
  render: (args: any) => {
    const [checked, setChecked] = useState(false);
    return <Toggle {...args} checked={checked} onChange={(e) => setChecked(e.target.checked)}>Enable notifications</Toggle>;
  },
  args: {},
};

export const Checked: Story = {
  render: (args: any) => {
    const [checked, setChecked] = useState(true);
    return <Toggle {...args} checked={checked} onChange={(e) => setChecked(e.target.checked)}>Dark mode</Toggle>;
  },
  args: {},
};

export const Disabled: Story = {
  args: {
    checked: false,
    disabled: true,
    children: 'Disabled toggle',
  },
};

export const DisabledChecked: Story = {
  args: {
    checked: true,
    disabled: true,
    children: 'Disabled checked',
  },
};

export const Small: Story = {
  render: (args: any) => {
    const [checked, setChecked] = useState(false);
    return <Toggle {...args} checked={checked} onChange={(e) => setChecked(e.target.checked)}>Small toggle</Toggle>;
  },
  args: {
    size: 'small',
  },
};

export const Large: Story = {
  render: (args: any) => {
    const [checked, setChecked] = useState(false);
    return <Toggle {...args} checked={checked} onChange={(e) => setChecked(e.target.checked)}>Large toggle</Toggle>;
  },
  args: {
    size: 'large',
  },
};