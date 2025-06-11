// Interface die de structuur van een fietsroute beschrijft
interface Route {
  routeId: number; // Unieke ID van de route
  name: string; // Naam van de route
  distance: number; // Totale afstand in kilometers
  duration: number; // Geschatte duur in minuten
}

// Interface die de props definieert voor de RouteList component
interface RouteListProps {
  routes: Route[]; // Lijst van beschikbare routes
  selectedRouteId: number | null; // ID van de momenteel geselekteerde route (of null als geen selectie)
  onRouteClick: (id: number) => void; // Callback-functie bij het klikken op een route
}

// Component die een lijst van routes toont waaruit de gebruiker kan kiezen
function RouteList({ routes, selectedRouteId, onRouteClick }: RouteListProps) {
  return (
    <div className="space-y-3 mb-6 px-4">
      {routes.map((route) => (
        <div
          key={route.routeId}
          onClick={() => onRouteClick(route.routeId)} // Wanneer de gebruiker op een route klikt
          className={`flex items-center justify-between p-4 rounded-lg border shadow-sm transition-colors duration-200 cursor-pointer ${
            selectedRouteId === route.routeId ? "route-card-selected" : ""
          }`}
        >
          <div>
            <h3 className="font-semibold">{route.name}</h3>
            {/* Toont de afstand van de route */}
            <p className="text-sm">Distance: {route.distance} km</p>
            {/* Toont de geschatte duur van de route */}
            <p className="text-sm">Duration: {route.duration} minutes</p>
          </div>

          {/* Pijl om aan te geven dat je op de route kunt klikken */}
          <span className="text-xl">&rarr;</span>
        </div>
      ))}
    </div>
  );
}

export default RouteList;
