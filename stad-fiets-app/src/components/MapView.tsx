import React, { useState, useEffect } from "react";
import {
  GoogleMap,
  Marker,
  Polyline,
  InfoWindow,
  useLoadScript,
} from "@react-google-maps/api";
import { motion } from "framer-motion";

/**
 * Statische kaartweergave voor route preview op de homepage
 */

// Props interface voor de MapView component
interface MapViewProps {
  selectedRoute?: {
    waypoints: {
      gpS_Latitude: number; // GPS breedtegraad van waypoint
      gpS_Longitude: number; // GPS lengtegraad van waypoint
      sequence: number; // Volgorde in de route
    }[];
    projects: {
      projectId: number; // Unieke ID van het project
      name: string; // Naam van het project
      gpS_Latitude: number; // GPS breedtegraad van project
      gpS_Longitude: number; // GPS lengtegraad van project
      sequence?: number; // Optionele volgorde (voor sortering)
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

const defaultLibraries: ("places" | "routes" | "drawing" | "visualization")[] =
  ["places"];

const MapView = ({ selectedRoute }: MapViewProps) => {
  // Google Maps API laden met places bibliotheek
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: defaultLibraries,
  });

  // State for the map instance
  const [map, setMap] = useState<google.maps.Map | null>(null);

  // State for which project info window is active
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);

  // Effect to fit map bounds when selectedRoute changes
  useEffect(() => {
    if (!map) return; // Harita yüklenmediyse çık

    console.log("MapView useEffect - selectedRoute:", selectedRoute);

    if (selectedRoute && selectedRoute.waypoints) {
      const waypoints = selectedRoute.waypoints; // Fix for linter error: type narrowing
      if (waypoints.length > 0) {
        console.log("Waypoints found:", waypoints);
        const bounds = new google.maps.LatLngBounds();
        waypoints.forEach((wp) => {
          bounds.extend({ lat: wp.gpS_Latitude, lng: wp.gpS_Longitude });
        });

        map.fitBounds(bounds);
      } else {
        console.log("Selected route has no waypoints, resetting map.");
        map.panTo(defaultCenter);
        map.setZoom(13);
      }
    } else {
      console.log("No route selected, resetting map.");
      // Eğer hiçbir rota seçilmemişse (selectedRoute null veya undefined), varsayılan merkeze dön
      map.panTo(defaultCenter);
      map.setZoom(13);
    }
  }, [map, selectedRoute]);

  // Laadscherm tonen als kaart henüz geladen değil
  if (!isLoaded) return <div>Loading map...</div>;

  // Waypoints sorteren op volgorde en omzetten naar coordinaten
  const sortedWaypoints =
    selectedRoute?.waypoints
      ?.slice()
      ?.sort((a, b) => a.sequence - b.sequence) ?? [];

  const routeCoordinates = sortedWaypoints.map((wp) => ({
    lat: wp.gpS_Latitude,
    lng: wp.gpS_Longitude,
  }));

  console.log("Route Coordinates for Polyline:", routeCoordinates);

  const routeStart = routeCoordinates[0] ?? defaultCenter;
  const routeEnd =
    routeCoordinates[routeCoordinates.length - 1] ?? defaultCenter;

  // Kaart centreren op start van route
  const routeCenter = routeCoordinates.length > 0 ? routeStart : defaultCenter;

  // Projectleri sırala
  const sortedProjects =
    selectedRoute?.projects
      ?.slice()
      ?.sort((a, b) => (a.sequence || 0) - (b.sequence || 0)) ?? [];

  const firstProject = sortedProjects[0];
  const lastProject = sortedProjects[sortedProjects.length - 1];

  return (
    <motion.div
      className="w-full h-64 rounded-xl overflow-hidden shadow-inner relative"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <GoogleMap
        mapContainerStyle={containerStyle}
        onLoad={(map) => setMap(map)}
        onUnmount={() => setMap(null)}
        options={{
          mapTypeControl: false,
          fullscreenControl: false,
          streetViewControl: false,
          zoomControl: false, // Hide zoom controls
          disableDefaultUI: true, // Hide all default UI
        }}
      >
        {/* RouteCoordinates boş olsa bile harita yüklenmeli ve markers veya polylines boş liste olarak çizilmeli. */}
        <>
          {/* Blauwe lijn voor de route */}
          <Polyline
            path={routeCoordinates}
            options={{
              strokeColor: "blue",
              strokeOpacity: 0.9,
              strokeWeight: 4,
            }}
          />

          {/* Project markers met kleuren en nummers */}
          {sortedProjects.map((project, index) => {
            const isFirst = project.projectId === firstProject?.projectId;
            const isLast = project.projectId === lastProject?.projectId;
            const sequenceNumber = project.sequence || index + 1;

            // Kleur bepalen op basis van project positie
            let backgroundColor: string;
            if (isFirst) {
              backgroundColor = "#4CAF50"; // Groen voor eerste project
            } else if (isLast) {
              backgroundColor = "#F44336"; // Rood voor laatste project
            } else {
              backgroundColor = "#2196F3"; // Mavi voor tussenliggende projecten
            }

            // Custom marker icoon met kleur en nummer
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
                position={{
                  lat: project.gpS_Latitude,
                  lng: project.gpS_Longitude,
                }}
                icon={customIcon}
                label={{
                  text: sequenceNumber.toString(),
                  color: "#FFFFFF",
                  fontSize: "12px",
                  fontWeight: "bold",
                }}
                onClick={() => setActiveProjectId(project.projectId)}
              >
                {/* Info window bij klikken op marker */}
                {activeProjectId === project.projectId && (
                  <InfoWindow
                    onCloseClick={() => setActiveProjectId(null)}
                    position={{
                      lat: project.gpS_Latitude,
                      lng: project.gpS_Longitude,
                    }}
                  >
                    <div style={{ fontSize: "14px", padding: "4px 8px" }}>
                      <strong>{project.name}</strong>
                      {/* Ekstra label voor start ve eind project */}
                      {isFirst && (
                        <div className="text-xs text-gray-500 mt-1">
                          Start of this route
                        </div>
                      )}
                      {isLast && (
                        <div className="text-xs text-gray-500 mt-1">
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
      </GoogleMap>
    </motion.div>
  );
};

export default MapView;
