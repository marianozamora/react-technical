import { useState, useCallback } from 'react';
import { Filters } from '../types';

interface UrlParams {
  searchTerm: string;
  sortOption: string;
  viewMode: string;
  filters: Filters;
}

export const useUrlParams = (): [UrlParams, (newParams: UrlParams) => void] => {
  const [urlParams, setUrlParams] = useState<UrlParams>(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      searchTerm: params.get('search') || '',
      sortOption: params.get('sort') || 'price-asc',
      viewMode: params.get('view') || 'grid',
      filters: {
        price: params.get('price') || undefined,
        bedrooms: params.get('bedrooms') || undefined,
        propertyType: params.get('type') || undefined,
        location: params.get('location') || undefined,
        area: params.get('area') || undefined,
      }
    };
  });

  const updateUrlParams = useCallback((newParams: UrlParams): void => {
    const params = new URLSearchParams();
    
    if (newParams.searchTerm) {
      params.set('search', newParams.searchTerm);
    }
    
    if (newParams.sortOption && newParams.sortOption !== 'price-asc') {
      params.set('sort', newParams.sortOption);
    }
    
    if (newParams.viewMode && newParams.viewMode !== 'grid') {
      params.set('view', newParams.viewMode);
    }

    if (newParams.filters) {
      Object.entries(newParams.filters).forEach(([key, value]) => {
        if (value) {
          if (key === 'propertyType') {
            params.set('type', value);
          } else {
            params.set(key, value);
          }
        }
      });
    }

    const newUrl = `${window.location.pathname}${params.toString() ? `?${params.toString()}` : ''}`;
    window.history.pushState({}, '', newUrl);
    
    setUrlParams(newParams);
  }, []);

  return [urlParams, updateUrlParams];
};
