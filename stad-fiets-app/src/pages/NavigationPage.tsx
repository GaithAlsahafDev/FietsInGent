// Import van benodigde componenten en Leaflet assets
import { MapContainer, TileLayer, Polyline } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import StartMarker from "../components/markeer/StartMarker";
import EndMarker from "../components/markeer/EndMarker";
import UserLocationMarker from "../components/markeer/UserLocationMarker";

// Startpositie van de kaart (centrum van de route)
<<<<<<< HEAD
const center: [number, number] = [51.060, 3.720]; // In de buurt van Gent

// Een voorbeeldroute (Groene Gordel Gent - dummy)
const route: [number, number][] = [
  [51.060, 3.720],
  [51.061, 3.723],
  [51.063, 3.725],
  [51.065, 3.727],
  [51.066, 3.730],
=======
const center: [number, number] = [51.06, 3.72]; // In de buurt van Gent

// Een voorbeeldroute (Groene Gordel Gent - dummy)
const route: [number, number][] = [
  [51.06, 3.72],
  [51.061, 3.723],
  [51.063, 3.725],
  [51.065, 3.727],
  [51.066, 3.73],
>>>>>>> demoBranch
];

// Component die een kaart toont met:
// - Blauwe route
// - Start- en eindmarker
// - Live positie van de gebruiker (witte cirkel met "me")
const NavigationPage = () => {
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
<<<<<<< HEAD
        <Polyline pathOptions={{ color: "blue", weight: 4 }} positions={route} />
=======
        <Polyline
          pathOptions={{ color: "blue", weight: 4 }}
          positions={route}
        />
>>>>>>> demoBranch

        {/* Startpunt met label S */}
        <StartMarker position={route[0]} />

        {/* Eindpunt met label E */}
        <EndMarker position={route[route.length - 1]} />

        {/* Me - huidige locatie van de gebruiker */}
        <UserLocationMarker />
      </MapContainer>
    </div>
  );
};

export default NavigationPage;
