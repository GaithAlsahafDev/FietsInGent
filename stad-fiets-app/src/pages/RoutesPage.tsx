import { useState, useMemo } from "react";
import LocatieInfo from "../components/LocatieInfo";
import FilterBar from "../components/FilterBar";
import RouteList from "../components/RouteList";

// defineer de locatie
export interface LocatieData {
  id: string;
  naam: string;
  toegangsprijs: string;
  toegankelijkheid: string;
  beschrijving: string;
}

// defineer de route
export interface RouteData {
  id: string;
  routenaam: string;
  locaties: LocatieData[];
  afstand: number;
  duur: string;
  omschrijving: string;
  datumGemaakt: string;
}

const RoutePage: React.FC = () => {
  // filter
  const filterOptions = ["all", "0-5km", "5-10km", ">10km"];
  const [selectedFilters, setSelectedFilters] = useState<string[]>(["all"]);

  // mock data
  const [routes] = useState<RouteData[]>([
    {
      id: "1",
      routenaam: "Route 1",
      locaties: [
        {
          id: "loc1",
          naam: "locatie 1",
          toegangsprijs: "gratis",
          toegankelijkheid: "ok",
          beschrijving: "Het is mooi.",
        },
      ],
      afstand: 3.2,
      duur: "45 min",
      omschrijving: "Het is mooi...",
      datumGemaakt: "2025-01-01",
    },
    {
      id: "2",
      routenaam: "Route 2",
      locaties: [
        {
          id: "loc2",
          naam: "locatie 2",
          toegangsprijs: "gratis",
          toegankelijkheid: "ok",
          beschrijving: "Het is heel mooi.",
        },
        {
          id: "loc3",
          naam: "locatie 3",
          toegangsprijs: "gratis",
          toegankelijkheid: "ok",
          beschrijving: "Het is heel heel mooi.",
        },
      ],
      afstand: 7.8,
      duur: "75 min",
      omschrijving: "Het is heel mooi...",
      datumGemaakt: "2025-01-01",
    },
    {
      id: "3",
      routenaam: "Route 3",
      locaties: [
        {
          id: "loc4",
          naam: "locatie 4",
          toegangsprijs: "€15",
          toegankelijkheid: "meeste ok",
          beschrijving: "Het is heel heel heel mooi.",
        },
      ],
      afstand: 15.5,
      duur: "150 min",
      omschrijving: "Oh my god mooi...",
      datumGemaakt: "2025-01-01",
    },
  ]);

  // status beheren
  const [showLocationInfo, setShowLocationInfo] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<LocatieData | null>(
    null
  );

  // route filteren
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

  // klik op filter
  const handleFilterClick = (filter: string) => {
    if (filter === "all") {
      setSelectedFilters(["all"]);
    } else {
      setSelectedFilters((prev) => {
        const newFilters = prev.includes("all")
          ? []
          : prev.filter((f) => f !== "all");

        return prev.includes(filter)
          ? newFilters.filter((f) => f !== filter)
          : [...newFilters, filter];
      });
    }
  };

  // klik op locatie
  const handleLocationClick = (e: React.MouseEvent, locatie: LocatieData) => {
    e.stopPropagation();
    setCurrentLocation(locatie);
    setShowLocationInfo(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-start bg-slate-50">
      <FilterBar
        filters={filterOptions}
        selectedFilter={selectedFilters}
        onFilterClick={handleFilterClick}
      />

      <RouteList routes={filteredRoutes} onLocationClick={handleLocationClick} />

      {showLocationInfo && currentLocation && (
        <LocatieInfo
          locatie={currentLocation}
          onClose={() => setShowLocationInfo(false)}
        />
      )}
    </div>
  );
};

export default RoutePage;