// React hooks en componenten importeren
import { useEffect, useState } from "react";
import FilterBar from "../components/FilterBar";
import RouteList from "../components/RouteList";
import StartNavigationButton from "../components/StartNavigationButton";
import MapView from "../components/MapView";

// Beschikbare filteropties voor de routes
const filters = ["All", "0-5 km", "5-10 km", "10+ km"];

// Type die een locatie van een project beschrijft
interface ProjectLocation {
  projectId: number; // Unieke ID van het project
  name: string; // Naam van het project
  gpS_Latitude: number; // GPS breedtegraad
  gpS_Longitude: number; // GPS lengtegraad
}

// Type die een waypoint op de route beschrijft
interface Waypoint {
  gpS_Latitude: number; // GPS breedtegraad van het waypoint
  gpS_Longitude: number; // GPS lengtegraad van het waypoint
  sequence: number; // Volgorde in de route
}

// Type die een route beschrijft zoals ontvangen van de API
interface ApiRoute {
  routeId: number; // Unieke ID van de route
  name: string; // Naam van de route
  distance: number; // Totale afstand in kilometers
  duration: number; // Geschatte tijdsduur in minuten
  copyright: string; // Informatie over auteursrechten (wordt momenteel niet gebruikt)
  projects: ProjectLocation[]; // Projecten langs de route
  waypoints: Waypoint[]; // Punten op de route
}

// Hoofdcomponent voor de startpagina van de app
export default function HomePage() {
  // Geselecteerde filters (bijv. "0-5 km")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);

  // Geselecteerde route ID (voor navigatie)
  const [selectedRouteId, setSelectedRouteId] = useState<number | null>(null);

  // Lijst van routes zoals opgehaald van de API
  const [routes, setRoutes] = useState<ApiRoute[]>([]);

  // Haalt de routes op van de API wanneer de component laadt
  useEffect(() => {
    const fetchRoutes = async () => {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_BASE_URL}/api/routes/homepage`
        );
        const data = await response.json();
        console.log("Fetched routes:", data);
        setRoutes(data);
      } catch (error) {
        console.error("Failed to fetch routes:", error);
      }
    };

    fetchRoutes();
  }, []);

  // Beheert wat er gebeurt wanneer een filter wordt aangeklikt
  // Beheert wat er gebeurt wanneer een filter wordt aangeklikt
  const handleFilterClick = (filter: string) => {
    setSelectedFilters([filter]); // altijd slechts één filter actief
    setSelectedRouteId(null);
  };

  // Wordt aangeroepen wanneer een route wordt aangeklikt
  const handleRouteClick = (id: number) => {
    console.log("Route clicked:", id);
    setSelectedRouteId(id);
    localStorage.setItem("SelectedRouteId", id.toString());
  };

  // Alleen routes tonen wanneer er minstens één filter geselecteerd is
  const showRoutesAndButton = selectedFilters.length > 0;

  // Toont gefilterde routes op basis van afstand
  const filteredRoutes =
    selectedFilters.includes("All") || selectedFilters.length === 0
      ? routes
      : routes.filter((route) => {
          return selectedFilters.some((filter) => {
            if (filter === "0-5 km") return route.distance < 5;
            if (filter === "5-10 km")
              return route.distance >= 5 && route.distance < 10;
            if (filter === "10+ km") return route.distance > 10;
            return false;
          });
        });

  // De geselecteerde route op basis van ID
  const selectedRoute =
    selectedRouteId !== null
      ? routes.find((r) => r.routeId === selectedRouteId)
      : undefined;

  // UI rendering
  return (
    <div className="flex flex-col min-h-screen pb-20 
                  bg-gradient-to-b from-blue-50 to-white 
                  dark:from-gray-800 dark:to-gray-900 
                  text-gray-900 dark:text-gray-100 
                  items-center justify-start">
      <div className="w-full max-w-md flex-grow">
        <div className="mx-4 mb-4">
          {/* Kaartweergave met geselecteerde routegegevens */}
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

        {/* Filterbalk component */}
        <FilterBar
          filters={filters}
          selectedFilter={selectedFilters}
          onFilterClick={handleFilterClick}
        />

        {/* Lijst met routes en navigatieknop weergeven indien filters actief zijn */}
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
