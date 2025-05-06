import { useState, useEffect, useMemo } from "react";
import { fetchRoutes } from "./api";
import { LocatieData, RouteData, UseRouteDataReturn } from "./types";

export const useRouteData = (): UseRouteDataReturn => {
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<string[]>(["all"]);
  const [expandedRouteId, setExpandedRouteId] = useState<string | null>(null);
  const [showLocationInfo, setShowLocationInfo] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<LocatieData | null>(
    null
  );

  const filterOptions = ["all", "0-5km", "5-10km", ">10km"];

  useEffect(() => {
    const loadRoutes = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchRoutes();
        setRoutes(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load routes');
      } finally {
        setIsLoading(false);
      }
    };

    loadRoutes();
  }, []);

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

  return {
    filterOptions,
    selectedFilters,
    filteredRoutes,
    expandedRouteId,
    showLocationInfo,
    currentLocation,
    isLoading,
    error,
    handleFilterClick,
    handleRouteClick,
    handleLocationClick,
    setShowLocationInfo,
  };
};