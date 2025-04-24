// Import van benodigde componenten en Leaflet assets
import { MapContainer, TileLayer, Marker, Polyline, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Standaard marker instellen zodat deze correct weergegeven wordt in TypeScript
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Startpositie van de kaart
const center: [number, number] = [51.158, 4.037];

// Voorbeeldroute bestaande uit meerdere coördinaten
const dummyRoute: [number, number][] = [
  [51.158, 4.037],
  [51.16, 4.04],
  [51.162, 4.045],
  [51.165, 4.05],
];

// Component die een kaart toont met een voorbeeldroute
const NavigationMap = () => {
  return (
    <div className="w-full h-screen z-0">
      {/* MapContainer definieert het Leaflet-kaartgebied */}
      <MapContainer center={center} zoom={15} className="w-full h-full z-0">
        
        {/* Achtergrondlaag van de kaart via OpenStreetMap */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Polyline tekent de route als een blauwe lijn op de kaart */}
        <Polyline pathOptions={{ color: "blue", weight: 4 }} positions={dummyRoute} />

        {/* Marker aan het begin van de route */}
        <Marker position={dummyRoute[0]}>
          <Popup>Startpunt</Popup>
        </Marker>

        {/* Marker aan het einde van de route */}
        <Marker position={dummyRoute[dummyRoute.length - 1]}>
          <Popup>Eindpunt</Popup>
        </Marker>
      </MapContainer>
    </div>
  );
};

export default NavigationMap;