import { mockProperties, mockLocations } from "./mockData";
import { GetPropertiesParams, PropertyApiResponse, Property, Location } from '../types';

const delay = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

export const propertyApi = {
	getProperties: async ({
		page = 1,
		filters = {},
		searchTerm,
		sortOption,
		sortDate,
	}: GetPropertiesParams): Promise<PropertyApiResponse> => {
		await delay(400);

		let filtered = [...mockProperties];

		if (filters.price) {
			filtered = filtered.filter((p) => p.price <= parseInt(filters.price!));
		}
		if (filters.bedrooms) {
			filtered = filtered.filter((p) => p.bedrooms === parseInt(filters.bedrooms!));
		}

		if (filters.propertyType) {
			filtered = filtered.filter(
				(p) => p.propertyType === filters.propertyType
			);
		}

		if (filters.location) {
			filtered = filtered.filter((p) => p.location.includes(filters.location!));
		}

		if (filters.area) {
			filtered = filtered.filter((p) => p.area <= parseInt(filters.area!));
		}

		if (searchTerm) {
			filtered = filtered.filter((p) =>
				p.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
				p.features.some(feature => feature.toLowerCase().includes(searchTerm.toLowerCase()))
			);
		}

		if (sortOption) {
			filtered = filtered.sort((a, b) => {
				if (sortOption === "price-asc") return a.price - b.price;
				if (sortOption === "price-desc") return b.price - a.price;
				if (sortOption === "date-listed") return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
				return 0;
			});
		}

		if (sortDate) {
			filtered = filtered.sort((a, b) => {
				if (sortDate === "date_asc") return new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
				if (sortDate === "date_desc")
					return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
				return 0;
			});
		}

		return {
			data: filtered.slice((page - 1) * 12, page * 12),
			total: filtered.length,
			page,
		};
	},

	getProperty: async (id: number): Promise<Property | undefined> => {
		await delay(500);
		return mockProperties.find((p) => p.id === id);
	},

	getLocations: async (): Promise<Location[]> => {
		await delay(300);
		return mockLocations;
	},
};
