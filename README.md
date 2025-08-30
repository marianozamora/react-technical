# React Technical - Property Search Application

A modern React application for searching and viewing real estate properties with an interactive map interface and advanced filtering capabilities.

## Features

- **Property Search**: Advanced search functionality with real-time filtering
- **Interactive Map**: Leaflet-based map displaying property locations with custom markers
- **Responsive Design**: Fully responsive layout that works on desktop, tablet, and mobile
- **Advanced Filtering**: Filter by price range, bedrooms, property type, location, and area
- **Dual View Modes**: Toggle between grid list view and interactive map view
- **URL State Management**: Shareable URLs with filter and search state
- **Modern UI**: Clean, professional interface with hover effects and smooth transitions

## Tech Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and development server
- **Leaflet** - Interactive maps with React Leaflet integration
- **Vitest** - Fast unit testing framework
- **Storybook** - Component documentation and development
- **CSS Custom Properties** - Maintainable styling with CSS variables

## Project Structure

```
src/
├── components/
│   ├── core/              # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Range.tsx
│   │   └── Toggle.tsx
│   └── features/          # Feature-specific components
│       ├── PropertyList.tsx
│       ├── PropertyItem.tsx
│       ├── PropertyFilters.tsx
│       ├── PropertySearch.tsx
│       └── PropertyMap.tsx
├── hooks/
│   └── useUrlParams.ts    # URL state management
├── api/
│   └── propertyApi.ts     # API integration
├── types/
│   └── index.ts           # TypeScript interfaces
└── App.tsx                # Main application component
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- pnpm (recommended package manager)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   pnpm install
   ```

### Development

Start the development server:
```bash
pnpm dev
```

The application will be available at `http://localhost:5173`

### Building

Build for production:
```bash
pnpm build
```

### Testing

Run tests:
```bash
pnpm test        # Run tests in watch mode
pnpm test:run    # Run tests once
pnpm test:ui     # Run tests with UI
```

Type checking:
```bash
pnpm typecheck
```

### Storybook

View component documentation and interactive examples:
```bash
pnpm storybook          # Start Storybook dev server
pnpm build-storybook    # Build Storybook for production
```

Storybook will be available at `http://localhost:6006`

## CSS Architecture

The project uses CSS Custom Properties (CSS variables) for maintainable styling:

### CSS Variables Categories

- **Colors**: Primary, secondary, backgrounds, text, borders
- **Spacing**: Consistent spacing scale from `--spacing-xs` to `--spacing-4xl`
- **Typography**: Font sizes from `--font-xs` to `--font-6xl`
- **Layout**: Responsive breakpoints and container dimensions
- **Effects**: Shadows, transitions, and border radius values

### Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px - 1023px
- **Mobile**: 480px - 767px
- **Small Mobile**: Below 480px

## Component Features

### PropertyList
- Grid layout with responsive columns
- Loading, error, and empty states
- Smooth hover animations

### PropertyMap
- Interactive Leaflet map
- Custom price markers
- Property popup details
- Fallback grid view when map fails

### PropertyFilters
- Price range slider
- Bedroom count selection
- Property type dropdown
- Location filtering
- Area range selection

### PropertySearch
- Real-time search with debouncing
- Clear search functionality
- Sort by price, date, bedrooms, area

## State Management

- **URL Persistence**: All filters, search terms, and view modes are synced with URL
- **Custom Hooks**: `useUrlParams` manages URL state synchronization
- **Local State**: React useState for component-specific state

## Performance Optimizations

- Optimized test suite (reduced from 243 to 45 tests)
- Memoized URL parameter updates to prevent infinite loops
- Efficient re-renders with proper dependency arrays
- Responsive images with object-fit

## Storybook

The project includes comprehensive Storybook documentation for all components:

### Available Stories

- **Core Components**: Button, Input, Select, Range, Toggle
- **Feature Components**: PropertyItem, PropertyList, PropertyFilters, PropertySearch
- **Interactive Controls**: All component props are controllable
- **Accessibility Testing**: Built-in a11y addon for accessibility validation

### Component Documentation

Each component story includes:
- Multiple variants and states
- Interactive property controls
- Accessibility testing
- Real-world usage examples

## Browser Support

- Modern browsers supporting CSS Grid and Custom Properties
- Mobile browsers with touch support
- Graceful fallbacks for older browsers
