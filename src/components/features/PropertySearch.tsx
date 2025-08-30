import { Input, Select, Button } from "../core";
import "./PropertySearch.css";

interface PropertySearchAndSortProps {
	searchTerm: string;
	setSearchTerm: (term: string) => void;
	sortOption: string;
	setSortOption: (option: string) => void;
}

export const PropertySearchAndSort = ({
	searchTerm,
	setSearchTerm,
	sortOption,
	setSortOption,
}: PropertySearchAndSortProps) => {
	const clearSearch = () => {
		setSearchTerm("");
	};

	return (
		<div className='property-search-sort'>
			<div className='search-container'>
				<div className='search-input-wrapper'>
					<Input
						type='text'
						placeholder='Search by location or features...'
						value={searchTerm}
						onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
						className='search-input'
					/>
					{searchTerm && (
						<Button 
							variant="ghost" 
							size="small"
							onClick={clearSearch}
							className='clear-search'
						>
							✕
						</Button>
					)}
				</div>
			</div>
			
			<div className='sort-container'>
				<Select
					label="Sort by"
					value={sortOption}
					onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortOption(e.target.value)}
					options={[
						{ value: 'price-asc', label: 'Price: Low to High' },
						{ value: 'price-desc', label: 'Price: High to Low' },
						{ value: 'date-listed', label: 'Date: Newest First' }
					]}
					className='sort-select'
				/>
			</div>
		</div>
	);
};