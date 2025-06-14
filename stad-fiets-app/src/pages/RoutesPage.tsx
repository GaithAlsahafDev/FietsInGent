import { useState, useEffect } from "react";
import LocatieInfo from "../components/LocatieInfo";
import FilterBar from "../components/FilterBar";
import RouteFunctie from "../components/RouteFunctie";
// import { RandomLocatie } from "../components/RandomLocatie"; // Voor testdoeleinden

// Bijgewerkte interface definities
export interface RouteData {
  routeld: number;
  name: string;
  projects: ProjectData[];
  distance: number;
  duration: number;
  description: string;
  copyright?: string;
}

export interface ProjectData {
  projectId: number;
  name: string;
  description: string;
  gpslatitude: number;
  gpslongitude: number;
  entryFee: string | null;
  accessibility: string;
  // ...andere velden die in de API aanwezig zijn
}

const RoutesPage: React.FC = () => {
  const filterOptions = ["all", "0-5km", "5-10km", ">10km"];
  const [selectedFilters, setSelectedFilters] = useState<string[]>(["all"]);
  const [routes, setRoutes] = useState<RouteData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Functie om routegegevens op te halen
  const fetchRouteData = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log("Bezig met API-verzoek..."); // Debug log

      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/routes`);
      console.log("API-responsstatus:", response.status); // Debug log

      if (!response.ok) {
        throw new Error(`HTTP-fout! Status: ${response.status}`);
      }

      const data = await response.json();
      console.log("API-gegevens ontvangen:", data); // Debug log

      // Controleer of data leeg is
      if (!data || data.length === 0) {
        console.warn("API retourneerde lege gegevens");
        setRoutes([]);
      } else {
        setRoutes(data);
      }
    } catch (err) {
      console.error("Fout bij ophalen routegegevens:", err);
      setError("Laden mislukt, controleer uw netwerkverbinding of probeer het later opnieuw");
      setRoutes([]);
    } finally {
      setLoading(false);
      console.log("Laadstatus beëindigd"); // Debug log
    }
  };

  useEffect(() => {
    fetchRouteData();
  }, []);

  // Filter klik afhandeling
  const handleFilterClick = (filter: string) => {
    setSelectedFilters([filter]);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center 
                      bg-gradient-to-b from-blue-50 to-white 
                      dark:from-gray-800 dark:to-gray-900 
                      text-gray-900 dark:text-gray-100">
        <div className="text-lg text-gray-600 dark:text-gray-300">Routes laden...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center 
                      bg-gradient-to-b from-blue-50 to-white 
                      dark:from-gray-800 dark:to-gray-900 
                      text-gray-900 dark:text-gray-100">
        <div className="text-lg text-red-500">{error}</div>
        <button
          onClick={fetchRouteData}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Opnieuw proberen
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-start 
                    bg-gradient-to-b from-blue-50 to-white 
                    dark:from-gray-800 dark:to-gray-900 
                    text-gray-900 dark:text-gray-100">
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
                <div className="text-center py-4 text-gray-500 dark:text-gray-400">
                  Geen routes gevonden
                </div>
              ) : (
                filteredRoutes.map((route) => (
                  <div
                    key={route.routeld}
                    onClick={() => handleRouteClick(route.routeld)}
                    className={`bg-white dark:bg-gray-700 rounded-lg shadow-sm p-4 cursor-pointer transition-all duration-300 ${expandedRouteId === route.routeld ? "ring-2 ring-blue-500" : ""
                      }`}
                    aria-expanded={expandedRouteId === route.routeld}
                  >
                    <div className="flex justify-between items-center">
                      <h3 className="text-lg font-bold text-[#0e141b] dark:text-white">
                        {route.name}
                      </h3>
                      <span className="text-gray-500 dark:text-gray-300 text-sm">
                        {route.distance}km. {route.duration}
                      </span>
                    </div>

                    {expandedRouteId === route.routeld && (
                      <div className="mt-3 space-y-3 text-sm">
                        <div>
                          <div className="font-semibold text-gray-700 dark:text-gray-200 mb-1">
                            Locatie
                          </div>
                          <div className="space-y-2">
                            {route.projects.map((locatie) => (
                              <button
                                key={locatie.projectId}
                                onClick={(e) => handleLocationClick(e, locatie)}
                                className="text-blue-600 hover:text-blue-800 hover:underline text-left w-full flex items-start"
                                aria-label={`Bekijk details van ${locatie.name}`}
                              >
                                <span className="mr-2">📍</span>
                                <span>{locatie.name}</span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <div className="font-semibold text-gray-700 dark:text-gray-200 mb-1">
                            Beschrijving
                          </div>
                          <p className="text-gray-600 dark:text-gray-300">{route.description}</p>
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>

            {showLocationInfo && currentLocation && (
              <LocatieInfo
                locatie={{
                  projectId: currentLocation.projectId,
                  naam: currentLocation.name,
                  beschrijving: currentLocation.description,
                  gpsBreedtegraad: currentLocation.gpslatitude,
                  gpsLengtegraad: currentLocation.gpslongitude,
                  toegangsprijs: currentLocation.entryFee,
                  toegankelijkheid: currentLocation.accessibility,
                }}
                onSluiten={() => setShowLocationInfo(false)}
              />
            )}
          </>
        )}
      </RouteFunctie>
    </div>
  );
};

export default RoutesPage;
