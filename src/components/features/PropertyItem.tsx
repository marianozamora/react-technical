import type { Property } from "@/types";
import "./PropertyItem.css";

interface PropertyItemProps {
	property: Property;
}

export const PropertyItem = ({ property }: PropertyItemProps) => {
	const formatPrice = (price: number): string => {
		return new Intl.NumberFormat('en-US', {
			style: 'currency',
			currency: 'USD',
			minimumFractionDigits: 0,
		}).format(price);
	};

	return (
		<div className='property-item'>
			<div className='property-image'>
				<img src={property.image} alt={property.location} />
				<div className='property-type'>{property.propertyType}</div>
			</div>
			<div className='property-content'>
				<div className='property-price'>{formatPrice(property.price)}</div>
				<h3 className='property-location'>{property.location}</h3>
				<div className='property-details'>
					<span className='bedrooms'>{property.bedrooms} bed</span>
					<span className='area'>{property.area} m²</span>
				</div>
				{property.features && property.features.length > 0 && (
					<div className='property-features'>
						{property.features.slice(0, 3).map((feature, index) => (
							<span key={index} className='feature-tag'>{feature}</span>
						))}
					</div>
				)}
				<div className='property-date'>Listed: {new Date(property.dateAdded).toLocaleDateString()}</div>
			</div>
		</div>
	);
};