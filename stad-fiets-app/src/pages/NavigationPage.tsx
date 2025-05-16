import {
  GoogleMap,
  Marker,
  Polyline,
  useLoadScript,
  BicyclingLayer,
} from "@react-google-maps/api";
import React, { useEffect, useState } from "react";
import { useRoutePolyline } from "../hooks/useRoutePolyline";

// Centrum van Gent als fallback (indien geolocatie niet beschikbaar is)
const center = { lat: 51.06, lng: 3.72 };

// Hoofdcomponent voor navigatie
const NavigationPage = () => {
  // Huidige locatie van de gebruiker
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  // Doellocatie (bijv. eerste POI op een geselecteerde route)
  const [destination, setDestination] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  // Laad de Google Maps API
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  // Haal de huidige locatie van de gebruiker op via Geolocation API
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });

        // 🌍 EXTERNE API AANROEP (mock voorbeeld):
        // Hier zou je normaal een externe API aanroepen om de POI’s van een route op te halen
        // Bijvoorbeeld via fetch("https://jouw-api.com/route/123/pois")
        // Het eerste POI-coördinaat wordt dan ingesteld als bestemming

        // ❗ Mock-doel voor test — Vervang dit met echte API-data
        setDestination({
          lat: 51.054342, // voorbeeld POI locatie
          lng: 3.717424,
        });
      },
      (error) => console.error("Geolocatie fout:", error),
      { enableHighAccuracy: true }
    );

    // Stop met volgen als component unmount
    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // Haal de fietsroute op tussen gebruiker en POI
  const { polyline, coordinates } = useRoutePolyline(userLocation, destination);

  // Toon laadscherm totdat de kaart geladen is
  if (!isLoaded) return <div>Kaart wordt geladen...</div>;

  return (
    <div className="w-full h-screen z-0">
      <GoogleMap
        mapContainerStyle={{ width: "100%", height: "100%" }}
        center={userLocation ?? center}
        zoom={15}
        options={{
          mapTypeControl: false,
          fullscreenControl: false,
          streetViewControl: false,
        }}
      >
        {/* 🛣️ Activeer fietsroutes (groene lijnen) op de kaart */}
        <BicyclingLayer />

        {/* 🟦 Teken de route als blauwe lijn */}
        {coordinates.length > 0 && (
          <>
            <Polyline
              path={coordinates}
              options={{ strokeColor: "blue", strokeWeight: 4 }}
            />
            {/* Marker voor startpunt van de route */}
            <Marker position={coordinates[0]} label="S" />

            {/* Marker voor eindpunt van de route */}
            <Marker position={coordinates[coordinates.length - 1]} label="E" />
          </>
        )}

        {/* 📍 Marker voor de huidige locatie van de gebruiker */}
        {userLocation && (
          <Marker
            position={userLocation}
            label="Me"
            options={{
              icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 6,
                fillColor: "#4285F4",
                fillOpacity: 1,
                strokeWeight: 2,
              },
            }}
          />
        )}
      </GoogleMap>
    </div>
  );
};

export default NavigationPage;
