import { useState, useEffect } from "react";
import {
  GoogleMap,
  Marker,
  Polyline,
  InfoWindow,
  useLoadScript,
} from "@react-google-maps/api";

/**
 * Statische kaartweergave voor route preview op de homepage
 */

// Props interface voor de MapView component
interface MapViewProps {
  selectedRoute?: {
    waypoints: {
      gpS_Latitude: number;     // GPS breedtegraad van waypoint
      gpS_Longitude: number;    // GPS lengtegraad van waypoint
      sequence: number;         // Volgorde in de route
    }[];
    projects: {
      projectId: number;        // Unieke ID van het project
      name: string;             // Naam van het project
      gpS_Latitude: number;     // GPS breedtegraad van project
      gpS_Longitude: number;    // GPS lengtegraad van project
      sequence?: number;        // Optionele volgorde (voor sortering)
    }[];
  };
}

// Styling voor de kaart container
const containerStyle = {
  width: "100%", 
  height: "256px",
  borderRadius: "1rem",
  overflow: "hidden",
};

// Standaard centrum voor als er geen route is geselecteerd
const defaultCenter = { lat: 51.054342, lng: 3.717424 };

// Google Night style voor donkere modus
const darkMapStyle = [
  { elementType: "geometry", stylers: [{ color: "#202c3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#202c3e" }] },
  {
    featureType: "administrative.locality",
    elementType: "labels.text.fill",
    stylers: [{ color: "#d59563" }],
  },
  {
    featureType: "poi",
    elementType: "labels.text.fill",
    stylers: [{ color: "#d59563" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#263c3f" }],
  },
  {
    featureType: "poi.park",
    elementType: "labels.text.fill",
    stylers: [{ color: "#6b9a76" }],
  },
  {
    featureType: "road",
    elementType: "geometry",
    stylers: [{ color: "#38414e" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#212a37" }],
  },
  {
    featureType: "road",
    elementType: "labels.text.fill",
    stylers: [{ color: "#9ca5b3" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#746855" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#1f2835" }],
  },
  {
    featureType: "road.highway",
    elementType: "labels.text.fill",
    stylers: [{ color: "#f3d19c" }],
  },
  {
    featureType: "transit",
    elementType: "geometry",
    stylers: [{ color: "#2f3948" }],
  },
  {
    featureType: "transit.station",
    elementType: "labels.text.fill",
    stylers: [{ color: "#d59563" }],
  },
  {
    featureType: "water",
    elementType: "geometry",
    stylers: [{ color: "#17263c" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#515c6d" }],
  },
  {
    featureType: "water",
    elementType: "labels.text.stroke",
    stylers: [{ color: "#17263c" }],
  },
];

/**
 * MapView component toont een statische kaart met een route-preview.
 * - Als dark mode actief is, wordt een nachtstijl toegepast.
 * - Route waypoints worden verbonden met een Polyline.
 * - Projects worden als markers weergegeven, met InfoWindow bij click.
 */
const MapView = ({ selectedRoute }: MapViewProps) => {  // Laden van Google Maps API (places library)
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY!,
    libraries: ["places"],
  });

  // State voor actieve InfoWindow (welk project is open)
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);

  // Detectie of dark mode actief is (kijkt naar class op <html>)
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains("dark")
  );
  useEffect(() => {
    const handler = () =>
      setIsDark(document.documentElement.classList.contains("dark"));
    window.addEventListener("themeChange", handler);
    return () => window.removeEventListener("themeChange", handler);
  }, []);

  // Toon laadindicator tot de kaart geladen is
  if (!isLoaded) return <div>Loading map...</div>;

  // Sorteer waypoints op sequence en maak coördinaten-array
  const sortedWaypoints =
    selectedRoute?.waypoints
      ?.slice()
      .sort((a, b) => a.sequence - b.sequence) ?? [];
  const routeCoordinates = sortedWaypoints.map((wp) => ({
    lat: wp.gpS_Latitude,
    lng: wp.gpS_Longitude,
  }));
  // Kies eerste waypoint als center, anders default
  const routeCenter =
    routeCoordinates.length > 0 ? routeCoordinates[0] : defaultCenter;

  // Sorteer projecten gelijksoortig op sequence
  const sortedProjects =
    selectedRoute?.projects
      ?.slice()
      .sort((a, b) => (a.sequence || 0) - (b.sequence || 0)) ?? [];
  const firstProject = sortedProjects[0];
  const lastProject = sortedProjects[sortedProjects.length - 1];

  return (
    <div
      className="
        w-full h-64 rounded-xl overflow-hidden shadow-inner relative
        bg-white dark:bg-gray-800
        border border-gray-200 dark:border-gray-700
      "
    >
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={routeCenter}
        zoom={13}
        options={{
          mapTypeControl: false,
          fullscreenControl: false,
          streetViewControl: false,
          // Pas darkMapStyle toe als isDark true is
          styles: isDark ? darkMapStyle : undefined,
        }}
      >
        {routeCoordinates.length > 0 && (
          <>
            {/* Verbind waypoints met een blauwe lijn */}
            <Polyline
              path={routeCoordinates}
              options={{
                strokeColor: isDark ? "#90CAF9" : "blue",
                strokeOpacity: 0.9,
                strokeWeight: 4,
              }}
            />

            {/* Toon marker voor elk project */}
            {sortedProjects.map((project, idx) => {
              const isFirst = project.projectId === firstProject?.projectId;
              const isLast = project.projectId === lastProject?.projectId;
              const seq = project.sequence ?? idx + 1;

              // Kies kleur per type project (start, eind, tussenliggend)
              let color = isFirst
                ? "#A5D6A7"
                : isLast
                ? "#EF9A9A"
                : isDark
                ? "#64B5F6"
                : "#2196F3";

              const icon = {
                path: "M12,2C8.13,2 5,5.13 5,9c0,5.25 7,13 7,13s7,-7.75 7,-13C19,5.13 15.87,2 12,2z",
                fillColor: color,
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
                  position={{
                    lat: project.gpS_Latitude,
                    lng: project.gpS_Longitude,
                  }}
                  icon={icon}
                  label={{
                    text: seq.toString(),
                    color: "#FFF",
                    fontSize: "12px",
                    fontWeight: "bold",
                  }}
                  onClick={() => setActiveProjectId(project.projectId)}
                >
                  {activeProjectId === project.projectId && (
                    <InfoWindow
                      onCloseClick={() => setActiveProjectId(null)}
                      position={{
                        lat: project.gpS_Latitude,
                        lng: project.gpS_Longitude,
                      }}
                    >
                      <div
                        className="text-gray-900 dark:text-gray-100"
                        style={{ fontSize: "14px", padding: "4px 8px" }}
                      >
                        {/* Naam van het project */}
                        <strong>{project.name}</strong>
                        {/* Labels voor start en eind */}
                        {isFirst && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            Start of this route
                          </div>
                        )}
                        {isLast && (
                          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                            End of this route
                          </div>
                        )}
                      </div>
                    </InfoWindow>
                  )}
                </Marker>
              );
            })}
          </>
        )}
      </GoogleMap>
    </div>
  );
};

export default MapView;