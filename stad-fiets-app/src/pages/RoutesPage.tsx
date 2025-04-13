import { useState } from 'react';
import LocatieInfo from '../components/LocatieInfo';
import FilterBar from '../components/FilterBar';

// defineer data van locatie
interface LocatieData {
  naam: string;
  toegangsprijs: string;
  toegankelijkheid: string;
  beschrijving: string;
}

// defineer data van route
interface RouteData {
  id: string;
  routenaam: string;
  locaties: LocatieData[];
  afstand: number; 
  duur: string;
  omschrijving: string;
  datumGemaakt: string;
}

const RouteThema: React.FC = () => {
  // filter
  const filterOptions = ['all', '0-5km', '5-10km', '>10km'];
  const [selectedFilters, setSelectedFilters] = useState<string[]>(['all']);

  // mock data 
  const [routes] = useState<RouteData[]>([
    {
      id: "1",
      routenaam: "Route 1",
      locaties: [
        {
          naam: "locatie 1",
          toegangsprijs: "gratis",
          toegankelijkheid: "ok",
          beschrijving: "Het is mooi."
        }
      ],
      afstand: 3.2,
      duur: "45 min",
      omschrijving: "Het is mooi...",
      datumGemaakt: "2025-01-01"
    },
    {
      id: "2",
      routenaam: "Route 2",
      locaties: [
        {
          naam: "locatie 2",
          toegangsprijs: "gratis",
          toegankelijkheid: "ok",
          beschrijving: "Het is heel mooi."
        },
        {
          naam: "locatie 3",
          toegangsprijs: "gratis",
          toegankelijkheid: "ok",
          beschrijving: "Het is heel heel mooi."
        }
      ],
      afstand: 7.8,
      duur: "75 min",
      omschrijving: "Het is heel mooi...",
      datumGemaakt: "2025-01-01"
    },
    {
      id: "3",
      routenaam: "Route 3",
      locaties: [
        {
          naam: "locatie 4",
          toegangsprijs: "€15",
          toegankelijkheid: "meeste ok",
          beschrijving: "Het is heel heel heel mooi."
        }
      ],
      afstand: 15.5,
      duur: "150 min", 
      omschrijving: "Oh my god mooi...",
      datumGemaakt: "2025-01-01"
    }
  ]);

  // status beheer
  const [expandedRouteId, setExpandedRouteId] = useState<string | null>(null);
  const [showLocationInfo, setShowLocationInfo] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<LocatieData | null>(null);

  // route filter
  const filteredRoutes = useMemo(() => {
    return routes.filter(route => {
      if (selectedFilters.includes('all')) return true;
      
      if (selectedFilters.includes('0-5km') && route.afstand <= 5) return true;
      if (selectedFilters.includes('5-10km') && route.afstand > 5 && route.afstand <= 10) return true;
      if (selectedFilters.includes('>10km') && route.afstand > 10) return true;
      
      return false;
    });
  }, [routes, selectedFilters]);

  // logic van filter
  const handleFilterClick = (filter: string) => {
    if (filter === 'all') {
      setSelectedFilters(['all']);
    } else {
      setSelectedFilters(prev => {
        const newFilters = prev.includes('all') 
          ? [] 
          : prev.filter(f => f !== 'all');
        
        return prev.includes(filter)
          ? newFilters.filter(f => f !== filter)
          : [...newFilters, filter];
      });
    }
  };

  // klik op route
  const handleRouteClick = (id: string) => {
    setExpandedRouteId(expandedRouteId === id ? null : id);
  };

  // klik op locatie
  const handleLocationClick = (e: React.MouseEvent, locatie: LocatieData) => {
    e.stopPropagation();
    setCurrentLocation(locatie);
    setShowLocationInfo(true);
  };

  return (
    <div className="min-h-screen flex flex-col justify-start bg-slate-50">
      {/* title */}
      <div className="p-4">
        <h2 className="text-center text-lg font-bold text-[#0e141b]">
          Route Pagina
        </h2>
      </div>

      {/* filter */}
      <FilterBar 
        filters={filterOptions}
        selectedFilter={selectedFilters}
        onFilterClick={handleFilterClick}
      />

      {/* route */}
      <div className="flex flex-col gap-4 px-4 pb-4">
        {filteredRoutes.map((route) => (
          <div 
            key={route.id}
            onClick={() => handleRouteClick(route.id)}
            className={`bg-white rounded-lg shadow-sm p-4 cursor-pointer transition-all duration-300 ${
              expandedRouteId === route.id ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            {/* basis info */}
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-[#0e141b]">
                {route.routenaam}
              </h3>
              <span className="text-gray-500 text-sm">
                {route.afstand}km. {route.duur}
              </span>
            </div>

            {/* meer info */}
            {expandedRouteId === route.id && (
              <div className="mt-3 space-y-3 text-sm">
                {/* locaties */}
                <div>
                  <div className="font-semibold text-gray-700 mb-1">Locatie</div>
                  <div className="space-y-2">
                    {route.locaties.map((locatie) => (
                      <button
                        key={locatie.id}
                        onClick={(e) => handleLocationClick(e, locatie)}
                        className="text-blue-600 hover:text-blue-800 hover:underline text-left w-full flex items-start"
                      >
                        {/* style van locaties */}
                        <span className="mr-2">📍</span>
                        <span>{locatie.naam}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* andere info */}
                <div className="flex">
                  <span className="font-semibold text-gray-700 w-20">Datum gemaakt</span>
                  <span className="text-gray-600">{route.datumGemaakt}</span>
                </div>

                <div>
                  <div className="font-semibold text-gray-700 mb-1">Omschrijving</div>
                  <p className="text-gray-600">{route.omschrijving}</p>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Locatie Pop-ups */}
      {showLocationInfo && currentLocation && (
        <LocatieInfo 
          locatie={currentLocation} 
          onClose={() => setShowLocationInfo(false)} 
        />
      )}
    </div>
  );
};

export default RouteThema;