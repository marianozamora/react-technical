import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Button, Input, Select, Range, Toggle } from './core';
import { PropertyItem } from './features/PropertyItem';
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

const Showcase = () => {
  const [inputValue, setInputValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [rangeValue, setRangeValue] = useState(50);
  const [toggleChecked, setToggleChecked] = useState(false);

  return (
    <div style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ marginBottom: '2rem', color: '#2c5aa0' }}>Component Showcase</h1>
      
      <section style={{ marginBottom: '3rem' }}>
        <h2 style={{ marginBottom: '1rem', color: '#333' }}>Core Components</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <div>
            <h3>Buttons</h3>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
            </div>
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <Button size="small">Small</Button>
              <Button size="medium">Medium</Button>
              <Button size="large">Large</Button>
              <Button loading>Loading</Button>
            </div>
          </div>

          <div>
            <h3>Form Controls</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Input 
                label="Text Input"
                placeholder="Enter text..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
              />
              
              <Select
                label="Select Options"
                value={selectValue}
                onChange={(e) => setSelectValue(e.target.value)}
                options={[
                  { value: '', label: 'Choose option...' },
                  { value: 'option1', label: 'Option 1' },
                  { value: 'option2', label: 'Option 2' },
                  { value: 'option3', label: 'Option 3' },
                ]}
              />
              
              <Range
                label="Range Slider"
                min={0}
                max={100}
                value={rangeValue}
                onChange={(e) => setRangeValue(Number(e.target.value))}
              />
              
              <Toggle
                checked={toggleChecked}
                onChange={(e) => setToggleChecked(e.target.checked)}
              >
                Toggle Switch
              </Toggle>
            </div>
          </div>
        </div>
      </section>

      <section>
        <h2 style={{ marginBottom: '1rem', color: '#333' }}>Property Components</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <PropertyItem property={sampleProperty} />
          <PropertyItem property={{
            ...sampleProperty,
            id: 2,
            propertyType: 'house',
            price: 1200000,
            location: 'Suburban Villa, Green Hills',
            bedrooms: 4,
            area: 220,
            features: ['garden', 'garage', 'fireplace', 'pool'],
            image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=400&h=300&fit=crop',
          }} />
        </div>
      </section>
    </div>
  );
};

const meta: Meta<typeof Showcase> = {
  title: 'Overview/Component Showcase',
  component: Showcase,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Interactive showcase of all available components with live examples.',
      },
    },
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const AllComponents: Story = {};