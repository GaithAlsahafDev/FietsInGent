import { Marker, Popup } from "react-leaflet";
import L from "leaflet";

// Custom marker met een witte cirkel en blauwe tekst "Me"
const userIcon = L.divIcon({
  className: "custom-user-icon",
  html: `<div style="
    width: 28px;
    height: 28px;
    background-color: white;
    border-radius: 50%;
    border: 2px solid #3b82f6;
    color: #3b82f6;
    font-weight: bold;
    font-size: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
  ">Me</div>`,
  iconSize: [28, 28],
  iconAnchor: [14, 14],
});

// Component die de positie van de gebruiker toont met een aangepaste marker
interface UserMarkerProps {
  position: [number, number];
}

function UserMarker({ position }: UserMarkerProps) {
  return (
    <Marker position={position} icon={userIcon}>
      <Popup>Your current location</Popup>
    </Marker>
  );
}

export default UserMarker;
