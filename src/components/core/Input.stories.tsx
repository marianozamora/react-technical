import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Input } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Core/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number'],
    },
    disabled: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args: any) => {
    const [value, setValue] = useState('');
    return <Input {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
  },
  args: {
    placeholder: 'Enter text...',
  },
};

export const WithLabel: Story = {
  render: (args: any) => {
    const [value, setValue] = useState('');
    return <Input {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
  },
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'your@email.com',
  },
};

export const Required: Story = {
  render: (args: any) => {
    const [value, setValue] = useState('');
    return <Input {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
  },
  args: {
    label: 'Required Field',
    placeholder: 'This field is required',
    required: true,
  },
};

export const WithError: Story = {
  render: (args: any) => {
    const [value, setValue] = useState('invalid@');
    return <Input {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
  },
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'your@email.com',
    error: 'Please enter a valid email address',
  },
};

export const WithHelperText: Story = {
  render: (args: any) => {
    const [value, setValue] = useState('');
    return <Input {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
  },
  args: {
    label: 'Username',
    placeholder: 'Enter username',
    helperText: 'Must be at least 3 characters',
  },
};

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    placeholder: 'Cannot edit this',
    disabled: true,
    value: 'Disabled value',
  },
};

export const Password: Story = {
  render: (args: any) => {
    const [value, setValue] = useState('');
    return <Input {...args} value={value} onChange={(e) => setValue(e.target.value)} />;
  },
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
  },
};