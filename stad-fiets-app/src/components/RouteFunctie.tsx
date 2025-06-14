import { useState, useMemo } from "react";
import { ProjectData, RouteData } from "../pages/RoutesPage";

interface RouteFunctieProps {
  routes: Array<RouteData & { locaties?: ProjectData[] }>;
  children: (props: {
    filteredRoutes: Array<RouteData & { locaties: ProjectData[] }>;
    expandedRouteId: number | null;
    handleRouteClick: (id: number) => void;
    handleLocationClick: (e: React.MouseEvent, locatie: ProjectData) => void;
    currentLocation: ProjectData | null;
    showLocationInfo: boolean;
    setShowLocationInfo: (show: boolean) => void;
  }) => React.ReactNode;
  selectedFilters: string[];
}

const RouteFunctie: React.FC<RouteFunctieProps> = ({
  routes,
  children,
  selectedFilters,
}) => {
  const [expandedRouteId, setExpandedRouteId] = useState<number | null>(null);
  const [showLocationInfo, setShowLocationInfo] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<ProjectData | null>(null);

  // Data normalisatie: zorg ervoor dat alle routes een locaties array hebben
  const normalizedRoutes = useMemo(() => {
    return routes.map(route => ({
      ...route,
      locaties: route.locaties || [] // Als locaties undefined of null is, gebruik een lege array
    }));
  }, [routes]);

  // Gebruik genormaliseerde data voor filtering
  const filteredRoutes = useMemo(() => {
    return normalizedRoutes.filter((route) => {
      if (selectedFilters.includes("all")) return true;
      if (selectedFilters.includes("0-5km") && route.distance <= 5) return true;
      if (selectedFilters.includes("5-10km") && route.distance > 5 && route.distance <= 10)
        return true;
      if (selectedFilters.includes(">10km") && route.distance > 10) return true;
      return false;
    });
  }, [normalizedRoutes, selectedFilters]);

  const handleRouteClick = (id: number) => {
    setExpandedRouteId(expandedRouteId === id ? null : id);
  };

  const handleLocationClick = (e: React.MouseEvent, locatie: ProjectData) => {
    e.stopPropagation();
    setCurrentLocation(locatie);
    setShowLocationInfo(true);
  };

  try {
    return children({
      filteredRoutes,
      expandedRouteId,
      handleRouteClick,
      handleLocationClick,
      currentLocation,
      showLocationInfo,
      setShowLocationInfo,
    });
  } catch (error) {
    console.error("Renderfout:", error);
    return (
      <div className="p-4 text-red-500 bg-red-50 rounded-lg">
        <p>Fout bij het laden van inhoud, ververs de pagina en probeer opnieuw</p>
        <button 
          onClick={() => window.location.reload()}
          className="mt-2 px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Pagina verversen
        </button>
      </div>
    );
  }
};

export default RouteFunctie;