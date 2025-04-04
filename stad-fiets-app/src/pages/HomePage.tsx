import { useState } from 'react';
import FilterBar from '../components/FilterBar';
import RouteList from '../components/RouteList';
import StartNavigationButton from '../components/StartNavigationButton';

// Dummy filters om de routes te filteren
const filters = ['All', 'innovatief wonen', 'stadsontwikkeling', 'groene initiatieven'];

// Dummy routes die getoond worden in de lijst
const dummyRoutes = [
  { id: 1, title: 'Groenpalen cycling route', distance: '9.1 miles' },
  { id: 2, title: 'Golden Gate Bridge route', distance: '10.2 miles' },
  { id: 3, title: 'Groene Gordel Gent', distance: '6.5 miles' },
];

export default function HomePage() {
  // De geselecteerde filter (standaard = 'All')
  const [selectedFilter, setSelectedFilter] = useState('All');

  // De geselecteerde route-ID (of null als geen route geselecteerd is)
  const [selectedRouteId, setSelectedRouteId] = useState<number | null>(null);

  // Wanneer een filter wordt aangeklikt: stel nieuwe filter in en reset geselecteerde route
  const handleFilterClick = (filter: string) => {
    setSelectedFilter(filter);
    setSelectedRouteId(null);
  };

  // Wanneer een route wordt aangeklikt: sla de ID op
  const handleRouteClick = (id: number) => {
    setSelectedRouteId(id);
  };

  return (
    // Container die de hele pagina vult en ruimte onderaan vrijlaat voor de vaste footer
    <div className="flex flex-col min-h-screen pb-20 bg-gradient-to-b from-blue-50 to-white items-center justify-start">

      {/* Middencontainer voor de inhoud (maximale breedte voor mobiel) */}
      <div className="w-full max-w-md flex-grow">
        
        {/* Header met titel van de app */}
        <header className="bg-white shadow-sm p-4 mb-4">
          <h1 className="text-2xl font-bold text-gray-800 text-center">Fiets in Gent</h1>
        </header>

        {/* Afbeelding van de kaart */}
        <div className="mx-4 mb-4">
          <img
            src="https://pbs.twimg.com/media/GE4Jw_PWgAA0TSa?format=jpg&name=900x900"
            alt="Map"
            className="w-full h-56 object-cover rounded-xl shadow-inner"
          />
        </div>

        {/* Component die de filters toont */}
        <FilterBar
          filters={filters}
          selectedFilter={selectedFilter}
          onFilterClick={handleFilterClick}
        />

        {/* Lijst van routes op basis van geselecteerde filter */}
        <RouteList
          routes={dummyRoutes}
          selectedRouteId={selectedRouteId}
          onRouteClick={handleRouteClick}
        />

        {/* Knop om navigatie te starten (actief alleen als een route gekozen is) */}
        <StartNavigationButton enabled={!!selectedRouteId} />
      </div>
    </div>
  );
}
