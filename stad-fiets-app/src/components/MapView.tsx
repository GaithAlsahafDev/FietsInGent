import {
  GoogleMap,
  Marker,
  Polyline,
  useLoadScript,
} from "@react-google-maps/api";
import React from "react";

// Interface voor de props van deze component.
// selectedRoute is optioneel en bevat info over een geselecteerde route.
interface MapViewProps {
  selectedRoute?: {
    id: number;
    title: string;
    distanceKm: number;
    routeCoordinates: [number, number][];
  };
}

// Stijl voor de kaartcontainer: zorgt voor breedte, hoogte en afgeronde hoeken.
const containerStyle = {
  width: "100%",
  height: "256px",
  borderRadius: "1rem",
  overflow: "hidden",
};

// Standaard centrum van de kaart (bijvoorbeeld Gent, België).
const defaultCenter = { lat: 51.054342, lng: 3.717424 };

// Hoofdcomponent voor het tonen van een Google Map met een route.
const MapView = ({ selectedRoute }: MapViewProps) => {
  // Laadt de Google Maps API-script. De API-key wordt uit de environment gehaald.
  // 'libraries' kan gebruikt worden om extra functionaliteit te laden.
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: [],
  });

  // Laat een laadmelding zien zolang de kaart nog niet geladen is.
  if (!isLoaded) return <div>Kaart wordt geladen...</div>;

  // Zet de route-coördinaten om naar een formaat dat Google Maps begrijpt.
  // Als er geen geselecteerde route is, wordt een lege array gebruikt.
  const routeCoordinates = selectedRoute
    ? selectedRoute.routeCoordinates.map(([lat, lng]) => ({ lat, lng }))
    : [];

  // Bepaal het startpunt van de route, of gebruik het standaardcentrum.
  const routeStart = routeCoordinates[0] ?? defaultCenter;
  // Bepaal het eindpunt van de route, of gebruik het standaardcentrum.
  const routeEnd =
    routeCoordinates[routeCoordinates.length - 1] ?? defaultCenter;

  return (
    // Container met styling voor de kaart.
    <div className="w-full h-64 rounded-xl overflow-hidden shadow-inner">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={routeStart} // Kaart centreren op het startpunt van de route.
        zoom={13} // Zoomniveau van de kaart.
        options={{
          mapTypeControl: false, // Verberg kaarttype-knop.
          fullscreenControl: false, // Verberg fullscreen-knop.
          streetViewControl: false, // Verberg Street View-knop.
        }}
      >
        {/* Teken alleen als er een geselecteerde route is */}
        {selectedRoute && (
          <>
            {/* Polyline tekent de route als een lijn op de kaart */}
            <Polyline
              path={routeCoordinates}
              options={{
                strokeColor: "blue", // Kleur van de lijn.
                strokeOpacity: 0.9, // Doorzichtigheid van de lijn.
                strokeWeight: 4, // Dikte van de lijn.
              }}
            />
            {/* Marker voor het startpunt van de route, met label 'S' */}
            <Marker position={routeStart} label="S" />
            {/* Marker voor het eindpunt van de route, met label 'E' */}
            <Marker position={routeEnd} label="E" />
          </>
        )}
      </GoogleMap>
    </div>
  );
};

export default MapView;
