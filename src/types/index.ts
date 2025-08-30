export interface Property {
  id: number;
  image: string;
  price: number;
  location: string;
  bedrooms: number;
  area: number;
  propertyType: string;
  lat: number;
  lng: number;
  dateAdded: string;
  features: string[];
}

export interface Location {
  id: number;
  name: string;
  count: number;
}

export interface Filters {
  price?: string;
  bedrooms?: string;
  propertyType?: string;
  location?: string;
  area?: string;
}

export interface GetPropertiesParams {
  page?: number;
  filters?: Filters;
  searchTerm?: string;
  sortOption?: string;
  sortDate?: string;
}

export interface PropertyApiResponse {
  data: Property[];
  total: number;
  page: number;
}