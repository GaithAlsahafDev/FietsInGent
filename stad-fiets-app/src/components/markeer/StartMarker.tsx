// StartMarker: toont een blauwe cirkel met de letter "S" op de kaart
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";

interface StartMarkerProps {
  position: [number, number];
}

// Blauwe cirkel met "S" als HTML DivIcon
const startIcon = L.divIcon({
  className: "",
  html: `<div style="
    background-color: #3B82F6;
    color: white;
    font-weight: bold;
    border-radius: 50%;
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
  ">S</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

function StartMarker({ position }: StartMarkerProps) {
  return (
    <Marker position={position} icon={startIcon}>
<<<<<<< HEAD
      <Popup>Startpunt</Popup>
=======
      <Popup>Start</Popup>
>>>>>>> demoBranch
    </Marker>
  );
}

export default StartMarker;
