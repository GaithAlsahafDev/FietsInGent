import { useState, useEffect } from "react";
import LocatieInfo from "../components/LocatieInfo";
import FilterBar from "../components/FilterBar";
import RouteFunctie from "../components/RouteFunctie";

export interface LocatieData {
  id: string;
  naam: string;
  toegangsprijs: string;
  toegankelijkheid: string;
  beschrijving: string;
}

export interface RouteData {
  id: string;
  routenaam: string;
  locaties: LocatieData[];
  afstand: number;
  duur: string;
  omschrijving: string;
  datumGemaakt: string;
}

const RoutesPage: React.FC = () => {
  const filterOptions = ["all", "0-5km", "5-10km", ">10km"];
  const [selectedFilters, setSelectedFilters] = useState<string[]>(["all"]);
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchRouteData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch('https://localhost:7133/api/routes');
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setRoutes(data);
    } catch (err) {
      console.error("Error fetching route data:", err);
      setError("Failed to load route data. Please try again later.");
      setRoutes([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRouteData();
  }, []);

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

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50">
        <div className="text-lg text-gray-600">Loading routes...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-50">
        <div className="text-lg text-red-500">{error}</div>
        <button 
          onClick={fetchRouteData}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-start bg-slate-50">
      <FilterBar
        filters={filterOptions}
        selectedFilter={selectedFilters}
        onFilterClick={handleFilterClick}
      />

      <RouteFunctie routes={routes} selectedFilters={selectedFilters}>
        {({
          filteredRoutes,
          expandedRouteId,
          handleRouteClick,
          handleLocationClick,
          currentLocation,
          showLocationInfo,
          setShowLocationInfo,
        }) => (
          <>
            <div className="flex flex-col gap-4 px-4 pb-4">
              {filteredRoutes.length === 0 ? (
                <div className="text-center py-4 text-gray-500">
                  No routes found
                </div>
              ) : (
                filteredRoutes.map((route) => (
                  <div
                    key={route.id}
                    onClick={() => handleRouteClick(route.id)}
                    className={`bg-white rounded-lg shadow-sm p-4 cursor-pointer transition-all duration-300 ${
                      expandedRouteId === route.id ? "ring-2 ring-blue-500" : ""
                    }`}
                    aria-expanded={expandedRouteId === route.id}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-bold text-[#0e141b]">
                        {route.routenaam}
                      </h3>
                      <span className="text-gray-500 text-sm">
                        {route.afstand}km. {route.duur}
                      </span>
                    </div>

                    {expandedRouteId === route.id && (
                      <div className="mt-3 space-y-3 text-sm">
                        <div>
                          <div className="font-semibold text-gray-700 mb-1">
                            Locatie
                          </div>
                          <div className="space-y-2">
                            {route.locaties.map((locatie) => (
                              <button
                                key={locatie.id}
                                onClick={(e) => handleLocationClick(e, locatie)}
                                className="text-blue-600 hover:text-blue-800 hover:underline text-left w-full flex items-start"
                                aria-label={`Bekijk de detail van ${locatie.naam}`}
                              >
                                <span className="mr-2">📍</span>
                                <span>{locatie.naam}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="flex">
                          <span className="font-semibold text-gray-700 w-20">
                            Datum gemaakt
                          </span>
                          <span className="text-gray-600">{route.datumGemaakt}</span>
                        </div>

                        <div>
                          <div className="font-semibold text-gray-700 mb-1">
                            Omschrijving
                          </div>
                          <p className="text-gray-600">{route.omschrijving}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {showLocationInfo && currentLocation && (
              <LocatieInfo
                locatie={currentLocation}
                onClose={() => setShowLocationInfo(false)}
              />
            )}
          </>
        )}
      </RouteFunctie>
    </div>
  );
};

export default RoutesPage;