import { useEffect, useState } from "react";
import { Button, Select, Range } from "../core";
import { propertyTypes } from "../../api/mockData";
import { propertyApi } from "../../api/propertyApi";
import type { Filters, Location } from "../../types";
import "./PropertyFilters.css";

interface PropertyFiltersProps {
	filters: Filters;
	setFilters: (filters: Filters) => void;
}

export const PropertyFilters = ({ filters, setFilters }: PropertyFiltersProps) => {
	const [locations, setLocations] = useState<Location[]>([]);

	useEffect(() => {
		const fetchLocations = async () => {
			try {
				const response = await propertyApi.getLocations();
				setLocations(response);
			} catch (error) {
				console.error("Error fetching locations:", error);
			}
		};
		fetchLocations();
	}, []);

	const handleFilterChange = (key: keyof Filters, value: string | number | null) => {
		setFilters({ ...filters, [key]: value });
	};

	const clearFilters = () => {
		setFilters({
			price: undefined,
			bedrooms: undefined,
			propertyType: undefined,
			location: undefined,
			area: undefined,
		});
	};

	return (
		<div className='property-filters'>
			<div className='filters-header'>
				<h2>Filters</h2>
				<Button 
					variant="ghost" 
					size="small" 
					onClick={clearFilters}
					className='clear-filters'
				>
					Clear All
				</Button>
			</div>
			
			<div className='filter-group'>
				<Range
					label="Maximum Price"
					min={100000}
					max={1500000}
					step={50000}
					value={filters.price ? Number(filters.price) : 1000000}
					onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFilterChange('price', e.target.value)}
					formatValue={(val: number) => `$${new Intl.NumberFormat().format(val)}`}
					className='filter-range'
				/>
			</div>

			<div className='filter-group'>
				<label className='filter-label'>Number of Bedrooms:</label>
				<div className='bedroom-options'>
					{[1, 2, 3, 4, 5].map(num => (
						<Button
							key={num}
							variant={parseInt(filters.bedrooms || '0') === num ? 'primary' : 'outline'}
							size="small"
							onClick={() => handleFilterChange('bedrooms', parseInt(filters.bedrooms || '0') === num ? null : num.toString())}
							className='bedroom-btn'
						>
							{num === 5 ? '5+' : num}
						</Button>
					))}
				</div>
			</div>

			<div className='filter-group'>
				<Select
					label="Property Type"
					value={filters.propertyType || ''}
					onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleFilterChange('propertyType', e.target.value || null)}
					options={[
						{ value: '', label: 'All Types' },
						...propertyTypes.map(type => ({ value: type, label: type }))
					]}
					className='filter-select'
				/>
			</div>

			<div className='filter-group'>
				<Select
					label="Location"
					value={filters.location || ''}
					onChange={(e: React.ChangeEvent<HTMLSelectElement>) => handleFilterChange('location', e.target.value || null)}
					options={[
						{ value: '', label: 'All Locations' },
						...locations.map(location => ({ 
							value: location.name, 
							label: `${location.name} (${location.count})` 
						}))
					]}
					className='filter-select'
				/>
			</div>

			<div className='filter-group'>
				<Range
					label="Maximum Area"
					min={50}
					max={500}
					step={10}
					value={filters.area ? Number(filters.area) : 500}
					onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleFilterChange('area', e.target.value)}
					formatValue={(val: number) => `${new Intl.NumberFormat().format(val)} m²`}
					className='filter-range'
				/>
			</div>
		</div>
	);
};