import {
  GoogleMap,
  Marker,
  Polyline,
  useLoadScript,
} from "@react-google-maps/api";
import React from "react";

interface MapViewProps {
  selectedRoute?: {
    id: number;
    title: string;
    distanceKm: number;
    routeCoordinates: [number, number][];
  };
}

const containerStyle = {
  width: "100%",
  height: "256px",
  borderRadius: "1rem",
  overflow: "hidden",
};

const defaultCenter = { lat: 51.054342, lng: 3.717424 };

const MapView = ({ selectedRoute }: MapViewProps) => {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: [],
  });

  if (!isLoaded) return <div>Kaart wordt geladen...</div>;

  const routeCoordinates = selectedRoute
    ? selectedRoute.routeCoordinates.map(([lat, lng]) => ({ lat, lng }))
    : [];

  const routeStart = routeCoordinates[0] ?? defaultCenter;
  const routeEnd =
    routeCoordinates[routeCoordinates.length - 1] ?? defaultCenter;

  return (
    <div className="w-full h-64 rounded-xl overflow-hidden shadow-inner">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={routeStart}
        zoom={13}
        options={{
          mapTypeControl: false,
          fullscreenControl: false,
          streetViewControl: false,
        }}
      >
        {/* Teken enkel als er een geselecteerde route is */}
        {selectedRoute && (
          <>
            <Polyline
              path={routeCoordinates}
              options={{
                strokeColor: "blue",
                strokeOpacity: 0.9,
                strokeWeight: 4,
              }}
            />
            <Marker position={routeStart} label="S" />
            <Marker position={routeEnd} label="E" />
          </>
        )}
      </GoogleMap>
    </div>
  );
};

export default MapView;
