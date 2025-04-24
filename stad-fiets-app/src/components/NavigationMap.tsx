import { useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import UserLocationMarker from "./markeer/UserLocationMarker";

// Stel het standaard marker-icoon in voor Leaflet
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// De coördinaten van het startpunt van de route
const routeStart: [number, number] = [51.057340, 3.720970];

// Een voorbeeldroute met meerdere punten op de kaart
const dummyRoute: [number, number][] = [
  [51.057340, 3.720970],
  [51.058400, 3.721500],
  [51.059000, 3.722300],
  [51.060200, 3.723400],
  [51.061000, 3.724500],
  [51.062000, 3.726000],
  [51.062700, 3.727000],
];

// Hoofdcomponent voor de navigatiekaart
const NavigationMap = () => {
  // Opslaan van de huidige positie van de gebruiker
  const [userPos, setUserPos] = useState<[number, number] | null>(null);

  return (
    <div className="w-full h-screen z-0">
      <MapContainer center={routeStart} zoom={15} className="w-full h-full z-0">
        {/* Basiskaart van OpenStreetMap */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Teken de blauwe lijn van de route */}
        <Polyline pathOptions={{ color: "blue", weight: 4 }} positions={dummyRoute} />

        {/* Deze code werkte niet*/
        
        /*Als de locatie van de gebruiker beschikbaar is, teken een lijn van zijn locatie naar 
        het beginpunt en vervolgens naar het eindpunt*/}
        {userPos && (
          <Polyline
            pathOptions={{ color: "red", weight: 4, dashArray: "5, 10" }}
            positions={[userPos, ...dummyRoute]}
          />
        )}

        {/* Marker voor het startpunt */}
        <Marker position={dummyRoute[0]}>
          <Popup>Startpunt</Popup>
        </Marker>

        {/* Marker voor het eindpunt */}
        <Marker position={dummyRoute[dummyRoute.length - 1]}>
          <Popup>Eindpunt</Popup>
        </Marker>

        {/* Marker die de locatie van de gebruiker toont */}
        <UserLocationMarker onPositionUpdate={setUserPos} />
      </MapContainer>
    </div>
  );
};

export default NavigationMap;
