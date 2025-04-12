// Interface voor één enkele route
interface Route {
  id: number;
  title: string;
  distanceKm: number; // ✅ afstand in kilometers
}

// Props voor de lijstcomponent
interface RouteListProps {
  routes: Route[];
  selectedRouteId: number | null;
  onRouteClick: (id: number) => void;
}

function RouteList({ routes, selectedRouteId, onRouteClick }: RouteListProps) {
  return (
    // Container voor de lijst van routes
    <div className="space-y-3 mb-6 px-4">
      {routes.map((route) => (
        <div
          key={route.id}
          onClick={() => onRouteClick(route.id)}
          className={`
            flex items-center justify-between 
            p-4 rounded-lg border shadow-sm
            transition-colors duration-200 cursor-pointer
            ${
              selectedRouteId === route.id
                ? 'bg-blue-50 border-blue-400'
                : 'bg-white border-gray-200 hover:bg-gray-50'
            }
          `}
        >
          <div>
            <h3 className="font-semibold text-gray-800">{route.title}</h3>
            <p className="text-sm text-gray-500">{route.distanceKm} km</p> {/* ✅ afstand in km */}
          </div>
          <span className="text-xl text-gray-400">&rarr;</span>
        </div>
      ))}
    </div>
  );
}

export default RouteList;
