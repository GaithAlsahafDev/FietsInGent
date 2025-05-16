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
import { useRoutePolyline, Coordinate } from "../hooks/useRoutePolyline";

// Stijl voor de kaartcontainer: vult het volledige scherm
const containerStyle = {
  width: "100vw",
  height: "100vh",
};

export default function NavigationMap() {
  // Laad Google Maps script met de juiste API key en bibliotheken
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  // Haal de huidige locatie van de gebruiker op via een custom hook
  const { userLocation } = useUserLocation();

  // 💡 Mock POI's (Points of Interest) – deze komen later uit een API
  const pois: Coordinate[] = [
    { lat: 51.054342, lng: 3.717424 },
    { lat: 51.058, lng: 3.72 },
    { lat: 51.0605, lng: 3.724 },
  ];

  // Bepaal het vertrekpunt (gebruiker) en bestemming (eerste POI)
  const origin = userLocation;
  const destination = pois.length > 0 ? pois[0] : null;

  // Haal polyline (route) en coördinaten op via een custom hook
  const { polyline, coordinates } = useRoutePolyline(origin, destination);

  // Toon laadscherm als de kaart nog niet geladen is
  if (!isLoaded) return <div>Kaart wordt geladen...</div>;

  // Decodeer de polyline naar een array van lat/lng objecten
  const decodedPath =
    polyline != null
      ? decode(polyline).map(([lat, lng]) => ({ lat, lng }))
      : [];

  return (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={origin ?? destination ?? { lat: 51.05, lng: 3.72 }}
      zoom={14}
    >
      {/* Fietsroutes laag */}
      <BicyclingLayer />

      {/* Marker voor de gebruiker */}
      {origin && <Marker position={origin} label="Me" />}
      {/* Markers voor POI's */}
      {pois.map((coord, index) => (
        <Marker key={index} position={coord} />
      ))}

      {/* Polyline voor de route */}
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
