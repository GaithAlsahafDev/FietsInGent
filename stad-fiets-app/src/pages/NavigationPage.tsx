import {
  GoogleMap,
  Marker,
  Polyline,
  useLoadScript,
  BicyclingLayer,
} from "@react-google-maps/api";
import React, { useEffect, useState } from "react";

// Startpositie van de kaart (Gent centrum)
const center = { lat: 51.06, lng: 3.72 };

// Dummyroute (polyline-coördinaten)
const route = [
  { lat: 51.06, lng: 3.72 },
  { lat: 51.061, lng: 3.723 },
  { lat: 51.063, lng: 3.725 },
  { lat: 51.065, lng: 3.727 },
  { lat: 51.066, lng: 3.73 },
];

const NavigationPage = () => {
  // Locatie van de gebruiker
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);

  // Google Maps laden via API key
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.key,
    libraries: ["places"],
  });

  // Haal live locatie van de gebruiker op
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      (error) => console.error("Geolocatie fout:", error),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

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
        {/* Fietslaag (BicyclingLayer) */}
        <BicyclingLayer />

        {/* Teken de route als een blauwe lijn */}
        <Polyline
          path={route}
          options={{ strokeColor: "blue", strokeWeight: 4 }}
        />

        {/* Marker: Startpunt met label "S" */}
        <Marker position={route[0]} label="S" />

        {/* Marker: Eindpunt met label "E" */}
        <Marker position={route[route.length - 1]} label="E" />

        {/* Marker: Huidige locatie van de gebruiker */}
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
