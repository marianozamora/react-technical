import { Property, Location } from '../types';

export const mockProperties: Property[] = [
	{
		id: 1,
		image: "https://placehold.co/600x400",
		price: 450000,
		location: "Calle Gran Vía 28, Madrid",
		bedrooms: 2,
		area: 85,
		propertyType: "Apartment",
		lat: 40.4197,
		lng: -3.7013,
		dateAdded: "2024-03-15",
		features: ["Parking", "Metro", "Balcony"],
	},
	{
		id: 2,
		image: "https://placehold.co/600x400",
		price: 750000,
		location: "Calle Serrano 43, Madrid",
		bedrooms: 3,
		area: 120,
		propertyType: "House",
		lat: 40.4279,
		lng: -3.6885,
		dateAdded: "2024-03-14",
		features: ["Garage", "Garden"],
	},
	{
		id: 3,
		image: "https://placehold.co/600x400",
		price: 350000,
		location: "Calle Princesa 15, Madrid",
		bedrooms: 1,
		area: 65,
		propertyType: "Apartment",
		lat: 40.4235,
		lng: -3.7172,
		dateAdded: "2024-03-13",
		features: ["Metro", "Balcony"],
	},
	{
		id: 4,
		image: "https://placehold.co/600x400",
		price: 1200000,
		location: "Paseo de la Castellana 89, Madrid",
		bedrooms: 4,
		area: 200,
		propertyType: "Penthouse",
		lat: 40.4389,
		lng: -3.6922,
		dateAdded: "2024-03-12",
		features: ["Rooftop", "Concierge", "Gym"],
	},
];

export const mockLocations: Location[] = [
	{ id: 1, name: "Salamanca", count: 8 },
	{ id: 2, name: "Centro", count: 15 },
	{ id: 3, name: "Chamberí", count: 12 },
	{ id: 4, name: "Retiro", count: 10 },
];

export const propertyTypes: string[] = [
	"House",
	"Apartment",
	"Duplex",
	"Penthouse",
	"Villa",
];
