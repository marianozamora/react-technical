import { Button } from "../core";
import { PropertyItem } from "./PropertyItem";
import type { Property } from "@/types";
import "./PropertyList.css";

interface PropertyListProps {
	properties: Property[];
	loading: boolean;
	error: string | null;
}

export const PropertyList = ({ properties, loading, error }: PropertyListProps) => {
	if (loading) {
		return (
			<div className="loading-state">
				<div className="spinner"></div>
				<p>Loading properties...</p>
			</div>
		);
	}

	if (error) {
		return (
			<div className="error-state">
				<p>Error loading properties: {error}</p>
				<Button onClick={() => window.location.reload()}>
					Try Again
				</Button>
			</div>
		);
	}

	if (!properties || properties.length === 0) {
		return (
			<div className="empty-state">
				<p>No properties found matching your criteria.</p>
			</div>
		);
	}

	return (
		<div className='property-list'>
			{properties.map((property) => (
				<PropertyItem key={property.id} property={property} />
			))}
		</div>
	);
};