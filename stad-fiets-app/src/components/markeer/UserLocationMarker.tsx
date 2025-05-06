<<<<<<< HEAD
import { useEffect, useState } from "react";
import { Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// Aangepaste marker voor de gebruiker (witte cirkel met blauwe tekst "me")
=======
import { useEffect } from "react";
import { Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// Aangepaste marker voor de gebruiker (blauw met tekst "me")
>>>>>>> demoBranch
const userIcon = L.divIcon({
  className: "custom-user-icon",
  html: `<div style="
    width: 28px;
    height: 28px;
    background-color: white;
    border: 2px solid #3b82f6;
    border-radius: 50%;
    font-size: 12px;
    font-weight: bold;
    color: #3b82f6;
    display: flex;
    align-items: center;
    justify-content: center;
  ">me</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

<<<<<<< HEAD
// Component voor het tonen van de huidige locatie van de gebruiker
function UserLocationMarker() {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const map = useMap();

  useEffect(() => {
    const watcher = navigator.geolocation.watchPosition(
      () => {
        // Vaste (dummy) locatie ingesteld op Korenmarkt in Gent
        const userPos: [number, number] = [51.054540, 3.721760];
        setPosition(userPos);
        map.setView(userPos, 16); // Kaart centreren op de locatie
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

  return position ? (
    <Marker position={position} icon={userIcon}>
      <Popup>Jij bent hier</Popup>
    </Marker>
  ) : null;
=======
interface Props {
  // Functie die de positie van de gebruiker doorstuurt naar de oudercomponent
  onPositionUpdate?: (pos: [number, number]) => void;
}

// Component dat een vaste gebruikerslocatie toont (Korenmarkt in Gent)
function UserLocationMarker({ onPositionUpdate }: Props) {
  const map = useMap();

  useEffect(() => {
    // Gesimuleerde positie van de gebruiker in het centrum van Gent
    const userPos: [number, number] = [51.05454, 3.72176];

    // Roep de functie aan als deze bestaat
    if (onPositionUpdate) onPositionUpdate(userPos);

    // Verplaats de kaart naar de gebruikerslocatie
    map.setView(userPos, 16);
  }, [map, onPositionUpdate]);

  return (
    <Marker position={[51.05454, 3.72176]} icon={userIcon}>
      <Popup>You are here</Popup>
    </Marker>
  );
>>>>>>> demoBranch
}

export default UserLocationMarker;
