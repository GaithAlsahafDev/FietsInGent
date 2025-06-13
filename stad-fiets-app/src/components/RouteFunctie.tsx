import { useState, useMemo } from "react";
import { LocatieData, RouteData } from "../pages/RoutesPage";


interface RouteFunctieProps {
  routes: RouteData[];
  children: (props: {
    filteredRoutes: RouteData[];
    expandedRouteId: string | null;
    handleRouteClick: (id: string) => void;
    handleLocationClick: (e: React.MouseEvent, locatie: LocatieData) => void;
    currentLocation: LocatieData | null;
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
  const [expandedRouteId, setExpandedRouteId] = useState<string | null>(null);
  const [showLocationInfo, setShowLocationInfo] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<LocatieData | null>(null);

  const filteredRoutes = useMemo(() => {
    return routes.filter((route) => {
      if (selectedFilters.includes("all")) return true;


      if (selectedFilters.includes("0-5km") && route.afstand <= 5) return true;
      if (
        selectedFilters.includes("5-10km") &&
        route.afstand > 5 &&
        route.afstand <= 10
      )
        return true;
      if (selectedFilters.includes(">10km") && route.afstand > 10) return true;


      return false;
    });
  }, [routes, selectedFilters]);

  const handleRouteClick = (id: string) => {
    setExpandedRouteId(expandedRouteId === id ? null : id);
  };


  const handleLocationClick = (e: React.MouseEvent, locatie: LocatieData) => {
    e.stopPropagation();
    setCurrentLocation(locatie);
    setShowLocationInfo(true);
  };


  return children({
    filteredRoutes,
    expandedRouteId,
    handleRouteClick,
    handleLocationClick,
    currentLocation,
    showLocationInfo,
    setShowLocationInfo,
  });
};


export default RouteFunctie;

