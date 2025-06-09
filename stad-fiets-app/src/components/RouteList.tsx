interface Route {
  routeId: number;
  name: string;
  distance: number;
}

interface RouteListProps {
  routes: Route[];
  selectedRouteId: number | null;
  onRouteClick: (id: number) => void;
}

function RouteList({ routes, selectedRouteId, onRouteClick }: RouteListProps) {
  return (
    <div className="space-y-3 mb-6 px-4">
      {routes.map((route) => (
        <div
          key={route.routeId}
          onClick={() => onRouteClick(route.routeId)}
          className={`flex items-center justify-between 
            p-4 rounded-lg border shadow-sm
            transition-colors duration-200 cursor-pointer
            ${selectedRouteId === route.routeId
              ? "bg-blue-50 border-blue-400"
              : "bg-white border-gray-200 hover:bg-gray-50"}
          `}
        >
          <div>
            <h3 className="font-semibold text-gray-800">{route.name}</h3>
            <p className="text-sm text-gray-500">{route.distance} km</p>
          </div>
          <span className="text-xl text-gray-400">&rarr;</span>
        </div>
      ))}
    </div>
  );
}

export default RouteList;
