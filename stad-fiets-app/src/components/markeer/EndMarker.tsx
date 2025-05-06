// EndMarker: toont een blauwe cirkel met de letter "E" op de kaart
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";

interface EndMarkerProps {
  position: [number, number];
}

// Blauwe cirkel met "E" als HTML DivIcon
const endIcon = L.divIcon({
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
  ">E</div>`,
  iconSize: [32, 32],
  iconAnchor: [16, 32],
});

function EndMarker({ position }: EndMarkerProps) {
  return (
    <Marker position={position} icon={endIcon}>
<<<<<<< HEAD
      <Popup>Eindpunt</Popup>
=======
      <Popup>End</Popup>
>>>>>>> demoBranch
    </Marker>
  );
}

export default EndMarker;
