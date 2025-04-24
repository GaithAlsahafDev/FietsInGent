// Import van benodigde componenten van React Leaflet en Leaflet zelf
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

//  Fix voor het standaard marker-icoon zodat het goed weergegeven wordt
let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

//  Component die een kleine kaart toont in de homepage met een marker in Gent
const MapView = () => {
  // Coördinaten van het centrum van Gent
  const gentCenter: [number, number] = [51.054342, 3.717424];

  return (
    // Container met vaste hoogte en afgeronde hoeken
    <div className="w-full h-56 rounded-xl overflow-hidden shadow-inner">
      {/* MapContainer is de hoofdcomponent van Leaflet */}
      <MapContainer center={gentCenter} zoom={13} className="w-full h-full z-0">
        {/* OpenStreetMap tiles worden gebruikt als achtergrond */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Marker op het midden van de kaart met een popup */}
        <Marker position={gentCenter}>
          <Popup>Welkom in Gent</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default MapView;
