import { useState } from "react";
import FilterBar from "../components/FilterBar";
import RouteList from "../components/RouteList";
import StartNavigationButton from "../components/StartNavigationButton";
import MapView from "../components/MapView";

// Nieuwe afstandsfilters in kilometers
<<<<<<< HEAD
const filters = ['All', '0-5 km', '5-10 km','10+ km'];
=======
const filters = ["All", "0-5 km", "5-10 km", "10+ km"];
>>>>>>> demoBranch

// Dummydata van routes met afstand in kilometers en coördinaten voor op de kaart
const dummyRoutes = [
  {
    id: 1,
<<<<<<< HEAD
    title: 'Groenpalen cycling route',
    distanceKm: 2.5,
    routeCoordinates: [
      [51.054, 3.717],
      [51.055, 3.719],
      [51.056, 3.721],
=======
    title: "Groenpalen cycling route",
    distanceKm: 6.8,
    routeCoordinates: [
      [51.067972, 3.732643],
      [51.067894, 3.729473],
      [51.06778, 3.728255],
      [51.065268, 3.71921],
      [51.059729, 3.711657],
      [51.060764, 3.709501],
>>>>>>> demoBranch
    ] as [number, number][],
  },
  {
    id: 2,
<<<<<<< HEAD
    title: 'Golden Gate Bridge route',
    distanceKm: 4.2,
    routeCoordinates: [
      [51.06, 3.72],
      [51.061, 3.722],
      [51.062, 3.725],
=======
    title: "Golden Gate Bridge route",
    distanceKm: 15.2,
    routeCoordinates: [
      [51.056198, 3.73869],
      [51.052239, 3.74047],
      [51.047558, 3.745759],
>>>>>>> demoBranch
    ] as [number, number][],
  },
  {
    id: 3,
<<<<<<< HEAD
    title: 'Groene Gordel Gent',
    distanceKm: 6.8,
    routeCoordinates: [
      [51.058, 3.73],
      [51.059, 3.733],
      [51.06, 3.736],
=======
    title: "Groene Gordel Gent",
    distanceKm: 2.5,
    routeCoordinates: [
      [51.062272, 3.717815],
      [51.059379, 3.718685],
>>>>>>> demoBranch
    ] as [number, number][],
  },
];


export default function HomePage() {
  // Ondersteunt meerdere afstandsfilters (meerdere tegelijk mogelijk, behalve "All")
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState<number | null>(null);

  // Wanneer een filter geklikt wordt:
  // - "All" selecteert alle routes en schakelt de andere uit
  // - Als een andere filter gekozen wordt, wordt "All" gedeactiveerd
  const handleFilterClick = (filter: string) => {
    if (filter === "All") {
      setSelectedFilters(["All"]);
      setSelectedRouteId(null);
    } else {
      let newFilters = [...selectedFilters];
      if (newFilters.includes("All")) {
        newFilters = [];
      }
      if (newFilters.includes(filter)) {
        newFilters = newFilters.filter((f) => f !== filter);
      } else {
        newFilters.push(filter);
      }
      setSelectedFilters(newFilters);
      setSelectedRouteId(null);
    }
  };

  // Als een route geselecteerd wordt, onthouden we die
  const handleRouteClick = (id: number) => {
    setSelectedRouteId(id);
  };

  // Routes en de startknop worden enkel getoond als er een filter is gekozen
  const showRoutesAndButton = selectedFilters.length > 0;

  // Filter de routes op basis van afstand (in kilometers)
  const filteredRoutes =
    selectedFilters.includes("All") || selectedFilters.length === 0
      ? dummyRoutes
      : dummyRoutes.filter((route) => {
          return selectedFilters.some((filter) => {
<<<<<<< HEAD
            if (filter === '0-5 km') return route.distanceKm < 3;
            if (filter === '5-10 km') return route.distanceKm >= 3 && route.distanceKm < 5;
            if (filter === '10+ km') return route.distanceKm > 7;
=======
            if (filter === "0-5 km") return route.distanceKm < 5;
            if (filter === "5-10 km")
              return route.distanceKm >= 5 && route.distanceKm < 10;
            if (filter === "10+ km") return route.distanceKm > 10;
>>>>>>> demoBranch
            return false;
          });
        });

  // Zoek de geselecteerde route om door te geven aan de kaart
  const selectedRoute = filteredRoutes.find((r) => r.id === selectedRouteId);

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-gradient-to-b from-blue-50 to-white items-center justify-start">
      <div className="w-full max-w-md flex-grow">
<<<<<<< HEAD
        <header className="bg-white shadow-sm p-4 mb-4">
          <h1 className="text-2xl font-bold text-gray-800 text-center">Fiets in Gent</h1>
        </header>

=======
>>>>>>> demoBranch
        {/* Interactieve kaart van Gent met eventueel geselecteerde route */}
        <div className="mx-4 mb-4">
          <MapView selectedRoute={selectedRoute} />
        </div>

        {/* Afstandsfilters */}
        <FilterBar
          filters={filters}
          selectedFilter={selectedFilters}
          onFilterClick={handleFilterClick}
        />

        {/* Lijst van routes + knop om te starten (enkel tonen indien filter gekozen is) */}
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
