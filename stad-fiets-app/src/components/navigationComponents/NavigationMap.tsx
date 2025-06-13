import { useState, useEffect, useMemo, useRef } from "react";
import { GoogleMap, Marker, Polyline, useLoadScript } from "@react-google-maps/api";
import { Waypoint, Project } from "../../hooks/useRouteData";

/**
 * Interactieve navigatiekaart voor het volgen van fietsroutes
 */

// Props voor de NavigationMap component
interface Props {
  userPosition: { lat: number; lng: number } | null;          // Huidige positie van de gebruiker
  setUserPosition: (val: { lat: number; lng: number }) => void; // Functie om gebruikerspositie bij te werken
  waypoints: Waypoint[];                                      // Lijst van route punten
  projects: Project[];                                        // Lijst van projecten langs de route
  onProjectMarkerClick: (project: Project) => void;          // Functie bij klikken op projectmarker
  startReached: boolean;                                      // Of de gebruiker het startpunt heeft bereikt
  mapContainerStyle?: React.CSSProperties;                   // CSS styling voor de kaart container
}

// Donkere stijl voor Google Maps (Night mode)
const darkMapStyle: google.maps.MapTypeStyle[] = [
  { elementType: "geometry", stylers: [{ color: "#202c3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#202c3e" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
  { featureType: "water", elementType: "labels.text.fill", stylers: [{ color: "#515c6d" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#263c3f" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
  { featureType: "road.highway", elementType: "geometry", stylers: [{ color: "#746855" }] },
  { featureType: "transit", elementType: "geometry", stylers: [{ color: "#2f3948" }] },
];

const NavigationMap = ({
  userPosition,
  setUserPosition,
  waypoints,
  projects,
  onProjectMarkerClick,
  startReached,
  mapContainerStyle = { width: "100%", height: "100%" },
}: Props) => {
  // Google Maps API laden met routes bibliotheek
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY!,
    libraries: ["routes"],
  });

  // Detecteer donker thema
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark")
  );
  useEffect(() => {
    const handler = () => setIsDark(
      document.documentElement.classList.contains("dark")
    );
    window.addEventListener("themeChange", handler);
    return () => window.removeEventListener("themeChange", handler);
  }, []);

  // Referenties voor het bijhouden van kaart objecten
  const currentDirectionsRendererRef = useRef<google.maps.DirectionsRenderer | null>(null);
  const mapRef = useRef<google.maps.Map | null>(null);
  const directionsServiceRef = useRef<google.maps.DirectionsService | null>(null);

  // Gesorteerde waypoints voor de route lijn
  const polylinePath = useMemo(() => {
    const sorted = waypoints.sort((a, b) => a.sequence - b.sequence);
    return sorted.map((wp) => ({
      lat: wp.gpsLatitude,
      lng: wp.gpsLongitude,
    }));
  }, [waypoints]);

  // Projecten gesorteerd op volgorde
  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => a.sequence - b.sequence);
  }, [projects]);

  const firstProject = sortedProjects[0];
  const lastProject = sortedProjects[sortedProjects.length - 1];

  // Effect voor het tekenen van route van gebruiker naar eerste project
  useEffect(() => {
    if (!mapRef.current || !userPosition || !firstProject || !isLoaded) return;

    // Oude route verwijderen
    if (currentDirectionsRendererRef.current) {
      currentDirectionsRendererRef.current.setMap(null);
      currentDirectionsRendererRef.current = null;
    }

    // Geen route tekenen als start is bereikt
    if (startReached) {
      return;
    }

    // DirectionsService initialiseren
    if (!directionsServiceRef.current) {
      directionsServiceRef.current = new google.maps.DirectionsService();
    }

    // Route verzoek maken
    const request: google.maps.DirectionsRequest = {
      origin: userPosition,
      destination: { lat: firstProject.gpsLatitude, lng: firstProject.gpsLongitude },
      travelMode: google.maps.TravelMode.DRIVING,
    };

    // Route ophalen van Google Maps
    directionsServiceRef.current.route(request, (result, status) => {
      if (status === "OK" && result) {
        // Nieuwe route renderer maken
        const directionsRenderer = new google.maps.DirectionsRenderer({
          suppressMarkers: true, // Standaard markers verbergen
          polylineOptions: {
            strokeColor: "#FF0000", // Rode kleur voor de route
            strokeOpacity: 0.8,
            strokeWeight: 4,
          },
        });

        directionsRenderer.setMap(mapRef.current!);
        directionsRenderer.setDirections(result);
        currentDirectionsRendererRef.current = directionsRenderer;
      }
    });

    // Cleanup functie
    return () => {
      if (currentDirectionsRendererRef.current) {
        currentDirectionsRendererRef.current.setMap(null);
      }
    };
  }, [userPosition, firstProject, startReached, isLoaded]);

  // Laadscherm tonen als kaart nog niet geladen is
  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        Loading map...
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      zoom={14}
      center={userPosition ?? { lat: 51.05, lng: 3.72 }}
      onLoad={(map) => {
        mapRef.current = map;
      }}
      options={{
        disableDefaultUI: true,
        zoomControl: true,
        gestureHandling: 'greedy',
        styles: isDark ? darkMapStyle : undefined,
      }}
    >
      {/* Blauwe lijn voor de hoofdroute */}
      <Polyline
        path={polylinePath}
        options={{
          strokeColor: "#007bff",
          strokeOpacity: 0.8,
          strokeWeight: 4,
        }}
      />

      {/* Marker voor de gebruikerspositie */}
      {userPosition && (
        <Marker
          position={userPosition}
          draggable
          onDragEnd={(e) => {
            const newPos = {
              lat: e.latLng?.lat() ?? userPosition.lat,
              lng: e.latLng?.lng() ?? userPosition.lng,
            };
            setUserPosition(newPos);
          }}
          icon={{
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 8,
            fillColor: "#4285F4",
            fillOpacity: 1,
            strokeWeight: 2,
            strokeColor: "white",
          }}
        />
      )}

      {/* Markers voor alle projecten met kleuren en nummers */}
      {projects.map((project) => {
        const isFirst = project.projectId === firstProject?.projectId;
        const isLast = project.projectId === lastProject?.projectId;
        const sequenceNumber = project.sequence;

        // Kleur bepalen op basis van projecttype
        let backgroundColor: string;
        if (isFirst) {
          backgroundColor = "#4CAF50"; // Groen voor eerste project
        } else if (isLast) {
          backgroundColor = "#F44336"; // Rood voor laatste project
        } else {
          backgroundColor = "#2196F3"; // Blauw voor tussenliggende projecten
        }

        // Custom marker icoon met nummer
        const customIcon = {
          path: "M12,2C8.13,2 5,5.13 5,9c0,5.25 7,13 7,13s7,-7.75 7,-13C19,5.13 15.87,2 12,2z",
          fillColor: backgroundColor,
          fillOpacity: 1,
          strokeColor: "#FFFFFF",
          strokeWeight: 2,
          scale: 1.5,
          anchor: new google.maps.Point(12, 24),
          labelOrigin: new google.maps.Point(12, 9),
        };

        return (
          <Marker
            key={project.projectId}
            position={{ lat: project.gpsLatitude, lng: project.gpsLongitude }}
            onClick={() => onProjectMarkerClick(project)}
            icon={customIcon}
            label={{
              text: sequenceNumber.toString(),
              color: "#FFFFFF",
              fontSize: "12px",
              fontWeight: "bold",
            }}
          />
        );
      })}
    </GoogleMap>
  );
};

export default NavigationMap;