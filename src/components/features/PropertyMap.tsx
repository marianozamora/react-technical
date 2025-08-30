import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Property } from "../../types";
import "./PropertyMap.css";

const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = defaultIcon;


interface PropertyMapProps {
  properties: Property[];
  selectedProperty?: Property | null;
  onPropertySelect: (property: Property) => void;
}

export const PropertyMap = ({ properties, selectedProperty: _, onPropertySelect }: PropertyMapProps) => {
  const madridCenter: [number, number] = [40.4168, -3.7038];

  if (!properties || properties.length === 0) {
    return (
      <div className="map-empty-state">
        <p>No properties to display on map</p>
      </div>
    );
  }

  return (
    <div className="property-map-container" style={{ height: '600px', width: '100%' }}>
      <MapContainer
        center={madridCenter}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
        whenReady={() => console.log('Map ready')}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {properties.map((property) => (
          <Marker
            key={property.id}
            position={[property.lat, property.lng]}
            eventHandlers={{
              click: () => onPropertySelect(property),
            }}
          >
            <Popup>
              <div className="map-popup">
                <div className="popup-image">
                  <img src={property.image} alt={property.location} />
                </div>
                <div className="popup-content">
                  <div className="popup-price">
                    {new Intl.NumberFormat('en-US', {
                      style: 'currency',
                      currency: 'USD',
                      minimumFractionDigits: 0,
                    }).format(property.price)}
                  </div>
                  <div className="popup-location">{property.location}</div>
                  <div className="popup-details">
                    <span>{property.bedrooms} bed</span>
                    <span>{property.area} m²</span>
                    <span>{property.propertyType}</span>
                  </div>
                  {property.features && property.features.length > 0 && (
                    <div className="popup-features">
                      {property.features.slice(0, 2).map((feature, index) => (
                        <span key={index} className="popup-feature">{feature}</span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};