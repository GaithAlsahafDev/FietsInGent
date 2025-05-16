import React from "react";
import {
  GoogleMap,
  Marker,
  Polyline,
  useLoadScript,
  BicyclingLayer,
} from "@react-google-maps/api";
import { decode } from "@googlemaps/polyline-codec";
import { useUserLocation } from "../hooks/useUserLocation";
import { useRoutePolyline } from "../hooks/useRoutePolyline";

const containerStyle = {
  width: "100vw",
  height: "100vh",
};

export default function NavigationMap() {
  // Google Maps API key via Vite
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.key,
    libraries: ["places"],
  });

  const { userLocation } = useUserLocation();
  const { polyline, coordinates } = useRoutePolyline();

  if (!isLoaded) return <div>Kaart wordt geladen...</div>;

  const decodedPath =
    polyline != null
      ? decode(polyline).map(([lat, lng]) => ({ lat, lng }))
      : [];

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={userLocation ?? decodedPath[0]}
      zoom={15}
    >
      <BicyclingLayer />

      {userLocation && <Marker position={userLocation} label="Me" />}

      {coordinates.map((coord, index) => (
        <Marker key={index} position={coord} />
      ))}

      <Polyline
        path={decodedPath}
        options={{
          strokeColor: "#007BFF",
          strokeOpacity: 1,
          strokeWeight: 5,
        }}
      />
    </GoogleMap>
  );
}
