
// Interface voor één enkele route
interface Route {
    id: number;
    title: string;
    distance: string;
  }
  
  // Props voor de RouteList component
  interface RouteListProps {
    routes: Route[];
    selectedRouteId: number | null;
    onRouteClick: (id: number) => void;
  }
  
  function RouteList({ routes, selectedRouteId, onRouteClick }: RouteListProps) {
    return (
      // Container met verticale ruimte tussen de routes
      <div className="space-y-3 mb-6 px-4">
        {routes.map((route) => (
          <div
            key={route.id} // Unieke sleutel per route
            onClick={() => onRouteClick(route.id)} // Roep klikfunctie aan met de ID van de route
            className={`
              flex items-center justify-between 
              p-4 rounded-lg border shadow-sm
              transition-colors duration-200 cursor-pointer
              ${
                selectedRouteId === route.id
                  // Als geselecteerd: blauwe achtergrond en rand
                  ? 'bg-blue-50 border-blue-400'
                  // Anders: witte achtergrond en grijze rand
                  : 'bg-white border-gray-200 hover:bg-gray-50'
              }
            `}
          >
            {/* Titel en afstand van de route */}
            <div>
              <h3 className="font-semibold text-gray-800">{route.title}</h3>
              <p className="text-sm text-gray-500">{route.distance}</p>
            </div>
  
            {/* Pijl naar rechts als visuele indicatie */}
            <span className="text-xl text-gray-400">&rarr;</span>
          </div>
        ))}
      </div>
    );
  }
  
  export default RouteList;
  