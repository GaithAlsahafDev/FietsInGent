// Import van componenten uit React & React Leaflet
import { useEffect, useState } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  Popup,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

// Standaard marker-icon instellen zodat deze correct werkt
const DefaultIcon = L.icon({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Startpositie van de kaart (in Klein-Sinaai)
const center: [number, number] = [51.158, 4.037];

//  Voorbeeld van een denkbeeldige route (polyline)
const dummyRoute: [number, number][] = [
  [51.158, 4.037],
  [51.1585, 4.0385],
  [51.159, 4.0405],
  [51.1595, 4.043],
  [51.16, 4.046],
  [51.1605, 4.049],
];

// Component die de huidige GPS-locatie van de gebruiker toont op de kaart
function UserLocationMarker() {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const map = useMap();

  useEffect(() => {
    const watcher = navigator.geolocation.watchPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const userPos: [number, number] = [latitude, longitude];
        console.log("Gebruikerspositie:", userPos);
        setPosition(userPos);
        map.setView(userPos, 16); // Zoom naar gebruiker
      },
      (err) => {
        console.error("GPS-fout:", err.message);
      },
      {
        enableHighAccuracy: true,
        maximumAge: 10000,
        timeout: 5000,
      }
    );

    return () => navigator.geolocation.clearWatch(watcher);
  }, [map]);

  // Toon marker alleen als er een positie beschikbaar is
  return position ? (
    <Marker position={position}>
      <Popup>Jij bent hier!</Popup>
    </Marker>
  ) : null;
}

// Hoofdcomponent voor de navigatiekaart
const NavigationMap = () => {
  return (
    <div className="w-full h-screen z-0">
      <MapContainer center={center} zoom={15} className="w-full h-full z-0">
        {/* Kaartachtergrond via OpenStreetMap */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Teken de route als een blauwe lijn */}
        <Polyline
          pathOptions={{ color: "blue", weight: 4 }}
          positions={dummyRoute}
        />

        {/* Marker aan het begin van de route */}
        <Marker position={dummyRoute[0]}>
          <Popup>Startpunt</Popup>
        </Marker>

        {/* Marker aan het einde van de route */}
        <Marker position={dummyRoute[dummyRoute.length - 1]}>
          <Popup>Eindpunt</Popup>
        </Marker>

        {/* Marker van de gebruiker die live beweegt */}
        <UserLocationMarker />
      </MapContainer>
    </div>
  );
};

export default NavigationMap;
