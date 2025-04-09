import { useState } from 'react';
import FilterBar from '../components/FilterBar';
import RouteList from '../components/RouteList';
import StartNavigationButton from '../components/StartNavigationButton';
import MapView from '../components/MapView';

// Lijst van beschikbare filters (mockdata)
const filters = ['All', 'innovatief wonen', 'stadsontwikkeling', 'groene initiatieven'];

// Lijst van routes met bijhorende categorieën (tags)
const dummyRoutes = [
  { id: 1, title: 'Groenpalen cycling route', distance: '9.1 miles', tags: ['groene initiatieven'] },
  { id: 2, title: 'Golden Gate Bridge route', distance: '10.2 miles', tags: ['innovatief wonen'] },
  { id: 3, title: 'Groene Gordel Gent', distance: '6.5 miles', tags: ['stadsontwikkeling'] },
];

export default function HomePage() {
  // Ondersteunt meerdere filters tegelijk (dus array, niet string)
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [selectedRouteId, setSelectedRouteId] = useState<number | null>(null);

  // Wanneer een filter geklikt wordt:
  // - Als "All" gekozen wordt, worden andere filters gereset
  // - Als een andere filter gekozen wordt, wordt "All" automatisch uitgeschakeld
  const handleFilterClick = (filter: string) => {
    if (filter === 'All') {
      setSelectedFilters(['All']);
      setSelectedRouteId(null);
    } else {
      let newFilters = [...selectedFilters];
      if (newFilters.includes('All')) {
        newFilters = [];
      }
      if (newFilters.includes(filter)) {
        newFilters = newFilters.filter(f => f !== filter);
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

  // Filter de routes afhankelijk van de gekozen filters
  const filteredRoutes =
    selectedFilters.includes('All') || selectedFilters.length === 0
      ? dummyRoutes
      : dummyRoutes.filter(route =>
          route.tags.some(tag => selectedFilters.includes(tag))
        );

  return (
    /* 
      Structuur van de pagina:
      1) flex-col + min-h-screen voor een volledige hoogte
      2) pb-20 om ruimte te voorzien voor de vaste footer
      3) items-center + justify-start om de inhoud netjes te centreren en bovenaan te beginnen
    */
    <div className="flex flex-col min-h-screen pb-20 bg-gradient-to-b from-blue-50 to-white items-center justify-start">
      
      {/* Container voor mobiel formaat: max-w-md */}
      <div className="w-full max-w-md flex-grow">
        
        {/* Titelbalk */}
        <header className="bg-white shadow-sm p-4 mb-4">
          <h1 className="text-2xl font-bold text-gray-800 text-center">Fiets in Gent</h1>
        </header>

        {/* Interactieve kaart van Gent */}
        <div className="mx-4 mb-4">
          <MapView />
        </div>

        {/* 🔘 Keuze van filters */}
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
