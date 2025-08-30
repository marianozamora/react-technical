import "./App.css";
import { Button } from "./components/core";
import { PropertyList } from "./components/features/PropertyList";
import { PropertyFilters } from "./components/features/PropertyFilters";
import { PropertySearchAndSort } from "./components/features/PropertySearch";
import { PropertyMap } from "./components/features/PropertyMap";
import { useUrlParams } from "./hooks/useUrlParams";
import { useState, useEffect } from "react";
import { propertyApi } from "./api/propertyApi";
import { Property, Filters } from './types';

function App() {
	const [properties, setProperties] = useState<Property[]>([]);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);
	const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
	
	const [urlParams, updateUrlParams] = useUrlParams();
	const [viewMode, setViewMode] = useState<string>(urlParams.viewMode);
	const [filters, setFilters] = useState<Filters>(urlParams.filters);
	const [searchTerm, setSearchTerm] = useState<string>(urlParams.searchTerm);
	const [sortOption, setSortOption] = useState<string>(urlParams.sortOption);

	useEffect(() => {
		const fetchProperties = async () => {
			setLoading(true);
			setError(null);
			try {
				const response = await propertyApi.getProperties({
					page: 1,
					filters,
					searchTerm,
					sortOption,
				});
				console.log("Fetched properties:", response.data);
				setProperties(response.data);
			} catch (err) {
				console.error("Error fetching properties:", err);
				setError(err instanceof Error ? err.message : 'An error occurred');
			} finally {
				setLoading(false);
			}
		};

		fetchProperties();
	}, [filters, searchTerm, sortOption]);

	useEffect(() => {
		updateUrlParams({
			searchTerm,
			sortOption,
			viewMode,
			filters
		});
	}, [searchTerm, sortOption, viewMode, filters]);

	return (
		<div className='App'>
			<header className='header'>
				<h1>Property Explorer</h1>
				<div className='search-bar'>
					<PropertySearchAndSort
						searchTerm={searchTerm}
						setSearchTerm={setSearchTerm}
						sortOption={sortOption}
						setSortOption={setSortOption}
					/>
				</div>
			</header>

			<main className='main-content'>
				<aside className='filters-panel'>
					<PropertyFilters filters={filters} setFilters={setFilters} />
				</aside>

				<section className='properties-view'>
					<div className='view-toggle'>
						<div className='view-buttons'>
							<Button 
								variant={viewMode === 'grid' ? 'primary' : 'outline'}
								onClick={() => setViewMode('grid')}
								className='view-btn'
							>
								📊 Grid View
							</Button>
							<Button 
								variant={viewMode === 'map' ? 'primary' : 'outline'}
								onClick={() => setViewMode('map')}
								className='view-btn'
							>
								🗺️ Map View
							</Button>
						</div>
						<div className='results-count'>
							{properties.length} properties found
						</div>
					</div>

					<div className={`content-area ${viewMode === 'map' ? 'map-view' : ''}`}>
						{viewMode === 'grid' ? (
							<PropertyList properties={properties} loading={loading} error={error} />
						) : (
							<PropertyMap 
								properties={properties} 
								selectedProperty={selectedProperty}
								onPropertySelect={setSelectedProperty}
							/>
						)}
					</div>
				</section>
			</main>
		</div>
	);
}

export default App;
