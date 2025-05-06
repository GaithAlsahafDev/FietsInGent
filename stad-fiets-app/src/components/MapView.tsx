// Import van React Leaflet componenten en types
<<<<<<< HEAD
import { MapContainer, TileLayer, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import StartMarker from './markeer/StartMarker';
import EndMarker from './markeer/EndMarker';
=======
import { MapContainer, TileLayer, Polyline, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import StartMarker from "./markeer/StartMarker";
import EndMarker from "./markeer/EndMarker";
>>>>>>> demoBranch

// Types voor de ontvangen props
interface MapViewProps {
  selectedRoute?: {
    id: number;
    title: string;
    distanceKm: number;
    routeCoordinates: [number, number][];
  };
}

// Kleine component om automatisch naar een positie te centreren
function MapFocus({ coordinates }: { coordinates: [number, number] }) {
  const map = useMap();
  map.setView(coordinates, 15);
  return null;
}

// Component voor het weergeven van een kaart met een route
const MapView = ({ selectedRoute }: MapViewProps) => {
  const defaultCenter: [number, number] = [51.054342, 3.717424]; // Centrum van Gent

  const shouldShowRoute = !!selectedRoute;

<<<<<<< HEAD
  const routeStart = shouldShowRoute ? selectedRoute!.routeCoordinates[0] : defaultCenter;
  const routeEnd = shouldShowRoute
    ? selectedRoute!.routeCoordinates[selectedRoute!.routeCoordinates.length - 1]
=======
  const routeStart = shouldShowRoute
    ? selectedRoute!.routeCoordinates[0]
    : defaultCenter;
  const routeEnd = shouldShowRoute
    ? selectedRoute!.routeCoordinates[
        selectedRoute!.routeCoordinates.length - 1
      ]
>>>>>>> demoBranch
    : defaultCenter;

  return (
    // Container van de kaart met vaste hoogte
    <div className="w-full h-56 rounded-xl overflow-hidden shadow-inner">
<<<<<<< HEAD
      <MapContainer center={defaultCenter} zoom={13} className="w-full h-full z-0">
=======
      <MapContainer
        center={defaultCenter}
        zoom={13}
        className="w-full h-full z-0"
      >
>>>>>>> demoBranch
        {/* Laag van OpenStreetMap */}
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Route tekenen indien geselecteerd */}
        {shouldShowRoute && (
          <>
            <Polyline
              positions={selectedRoute!.routeCoordinates}
<<<<<<< HEAD
              pathOptions={{ color: 'blue', weight: 4 }}
=======
              pathOptions={{ color: "blue", weight: 4 }}
>>>>>>> demoBranch
            />

            {/* Beginpunt van de route met speciaal icoon */}
            <StartMarker position={routeStart} />

            {/* Eindpunt van de route met speciaal icoon */}
            <EndMarker position={routeEnd} />

            {/* Verplaats kaart naar startpunt */}
            <MapFocus coordinates={routeStart} />
          </>
        )}
      </MapContainer>
    </div>
  );
};

export default MapView;
