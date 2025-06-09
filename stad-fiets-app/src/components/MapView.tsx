import React, { useState } from "react";
import {
  GoogleMap,
  Marker,
  Polyline,
  InfoWindow,
  useLoadScript,
} from "@react-google-maps/api";

interface MapViewProps {
  selectedRoute?: {
    waypoints: {
      gpS_Latitude: number;
      gpS_Longitude: number;
      sequence: number;
    }[];
    projects: {
      projectId: number;
      name: string;
      gpS_Latitude: number;
      gpS_Longitude: number;
    }[];
  };
}

const containerStyle = {
  width: "100%",
  height: "256px",
  borderRadius: "1rem",
  overflow: "hidden",
};

const defaultCenter = { lat: 51.054342, lng: 3.717424 };

const MapView = ({ selectedRoute }: MapViewProps) => {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
    libraries: ["places"],
  });

  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);

  if (!isLoaded) return <div>Loading map...</div>;

  const sortedWaypoints = selectedRoute?.waypoints
    ?.slice()
    ?.sort((a, b) => a.sequence - b.sequence) ?? [];

  const routeCoordinates = sortedWaypoints.map((wp) => ({
    lat: wp.gpS_Latitude,
    lng: wp.gpS_Longitude,
  }));

  const routeStart = routeCoordinates[0] ?? defaultCenter;
  const routeEnd = routeCoordinates[routeCoordinates.length - 1] ?? defaultCenter;

  const routeCenter = routeCoordinates.length > 0 ? routeStart : defaultCenter;

  const firstProject = selectedRoute?.projects[0];
  const lastProject = selectedRoute?.projects[selectedRoute.projects.length - 1];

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
            {/* خط الطريق */}
            <Polyline
              path={routeCoordinates}
              options={{
                strokeColor: "blue",
                strokeOpacity: 0.9,
                strokeWeight: 4,
              }}
            />

            {/* ماركرات المشاريع */}
            {selectedRoute?.projects.map((project) => {
              const isFirst = project.projectId === firstProject?.projectId;
              const isLast = project.projectId === lastProject?.projectId;

              let iconUrl: string;
              if (isFirst) {
                iconUrl = "http://maps.google.com/mapfiles/kml/paddle/go.png";
              } else if (isLast) {
                iconUrl = "http://maps.google.com/mapfiles/kml/paddle/stop.png";
              } else {
                iconUrl = "http://maps.google.com/mapfiles/ms/icons/purple-dot.png";
              }

              return (
                <Marker
                  key={project.projectId}
                  position={{
                    lat: project.gpS_Latitude,
                    lng: project.gpS_Longitude,
                  }}
                  icon={{
                    url: iconUrl,
                    scaledSize: new window.google.maps.Size(28, 28),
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
                      <div style={{ fontSize: "14px", padding: "4px 8px" }}>
                        <strong>{project.name}</strong>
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
