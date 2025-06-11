import React, { useState } from "react";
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

const MapView = ({ selectedRoute }: MapViewProps) => {
  // Google Maps API laden met places bibliotheek
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  // State voor welk project info window actief is
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);

  // Laadscherm tonen als kaart nog niet geladen is
  if (!isLoaded) return <div>Loading map...</div>;

  // Waypoints sorteren op volgorde en omzetten naar coordinaten
  const sortedWaypoints = selectedRoute?.waypoints
    ?.slice()
    ?.sort((a, b) => a.sequence - b.sequence) ?? [];

  const routeCoordinates = sortedWaypoints.map((wp) => ({
    lat: wp.gpS_Latitude,
    lng: wp.gpS_Longitude,
  }));

  const routeStart = routeCoordinates[0] ?? defaultCenter;
  const routeEnd = routeCoordinates[routeCoordinates.length - 1] ?? defaultCenter;

  // Kaart centreren op start van route
  const routeCenter = routeCoordinates.length > 0 ? routeStart : defaultCenter;

  // Projecten sorteren op volgorde
  const sortedProjects = selectedRoute?.projects
    ?.slice()
    ?.sort((a, b) => (a.sequence || 0) - (b.sequence || 0)) ?? [];

  const firstProject = sortedProjects[0];
  const lastProject = sortedProjects[sortedProjects.length - 1];

  return (
    <div className="w-full h-64 rounded-xl overflow-hidden shadow-inner relative">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={routeCenter}
        zoom={13}
        options={{
          mapTypeControl: false,
          fullscreenControl: false,
          streetViewControl: false,
        }}
      >
        {routeCoordinates.length > 0 && (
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
              const sequenceNumber = project.sequence || (index + 1);

              // Kleur bepalen op basis van project positie
              let backgroundColor: string;
              if (isFirst) {
                backgroundColor = "#4CAF50"; // Groen voor eerste project
              } else if (isLast) {
                backgroundColor = "#F44336"; // Rood voor laatste project
              } else {
                backgroundColor = "#2196F3"; // Blauw voor tussenliggende projecten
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
                        {/* Extra labels voor start en eind project */}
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
        )}
      </GoogleMap>
    </div>
  );
};

export default MapView;