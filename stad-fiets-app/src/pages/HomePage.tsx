import { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import RouteList from "../components/RouteList";
import StartNavigationButton from "../components/StartNavigationButton";
import MapView from "../components/MapView";

const filters = ["All", "0-5 km", "5-10 km", "10+ km"];

type ProjectLocation = {
  projectId: number;
  name: string;
  gpS_Latitude: number;
  gpS_Longitude: number;
};

type Waypoint = {
  gpS_Latitude: number;
  gpS_Longitude: number;
  sequence: number;
};

type ApiRoute = {
  routeId: number;
  name: string;
  distance: number;
  projects: ProjectLocation[];
  waypoints: Waypoint[];
};

export default function HomePage() {
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState<number | null>(null);
  const [routes, setRoutes] = useState<ApiRoute[]>([]);

  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/routes/homepage`);
        const data = await response.json();
        setRoutes(data);
      } catch (error) {
        console.error("Failed to fetch routes:", error);
      }
    };

    fetchRoutes();
  }, []);

  const handleFilterClick = (filter: string) => {
    if (filter === "All") {
      setSelectedFilters(["All"]);
      setSelectedRouteId(null);
    } else {
      let newFilters = [...selectedFilters];
      if (newFilters.includes("All")) newFilters = [];
      if (newFilters.includes(filter)) {
        newFilters = newFilters.filter((f) => f !== filter);
      } else {
        newFilters.push(filter);
      }
      setSelectedFilters(newFilters);
      setSelectedRouteId(null);
    }
  };

  const handleRouteClick = (id: number) => {
  console.log("Route clicked:", id);
  setSelectedRouteId(id);

  localStorage.setItem("SelectedRouteId", id.toString());
};


  const showRoutesAndButton = selectedFilters.length > 0;

  const filteredRoutes =
    selectedFilters.includes("All") || selectedFilters.length === 0
      ? routes
      : routes.filter((route) => {
        return selectedFilters.some((filter) => {
          if (filter === "0-5 km") return route.distance < 5;
          if (filter === "5-10 km") return route.distance >= 5 && route.distance < 10;
          if (filter === "10+ km") return route.distance > 10;
          return false;
        });
      });

  const selectedRoute =
    selectedRouteId !== null
      ? routes.find((r) => r.routeId === selectedRouteId)
      : undefined;

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-gradient-to-b from-blue-50 to-white items-center justify-start">
      <div className="w-full max-w-md flex-grow">
        <div className="mx-4 mb-4">
          <MapView
            key={selectedRouteId ?? "no-selection"}
            selectedRoute={
              selectedRoute
                ? {
                  waypoints: selectedRoute.waypoints,
                  projects: selectedRoute.projects,
                }
                : undefined
            }
          />
        </div>

        <FilterBar
          filters={filters}
          selectedFilter={selectedFilters}
          onFilterClick={handleFilterClick}
        />

        {showRoutesAndButton && (
          <>
            <RouteList
              routes={filteredRoutes}
              selectedRouteId={selectedRouteId}
              onRouteClick={handleRouteClick}
            />
            <StartNavigationButton enabled={!!selectedRouteId} />
          </>
        )}
      </div>
    </div>
  );
}
