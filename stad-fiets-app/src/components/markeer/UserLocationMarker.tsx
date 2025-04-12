import { useEffect, useState } from "react";
import { Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

// Aangepaste marker voor de gebruiker (witte cirkel met blauwe tekst "me")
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
}

export default UserLocationMarker;
