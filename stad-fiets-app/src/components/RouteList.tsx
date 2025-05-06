// Interface voor één enkele route
interface Route {
  id: number;
  title: string;
<<<<<<< HEAD
  distanceKm: number; // ✅ afstand in kilometers
}

// Props voor de lijstcomponent
=======
  distanceKm: number;
}

// Props voor de RouteList component
>>>>>>> demoBranch
interface RouteListProps {
  routes: Route[];
  selectedRouteId: number | null;
  onRouteClick: (id: number) => void;
}

function RouteList({ routes, selectedRouteId, onRouteClick }: RouteListProps) {
  return (
<<<<<<< HEAD
    // Container voor de lijst van routes
    <div className="space-y-3 mb-6 px-4">
      {routes.map((route) => (
        <div
          key={route.id}
          onClick={() => onRouteClick(route.id)}
=======
    // Container met verticale ruimte tussen de routes
    <div className="space-y-3 mb-6 px-4">
      {routes.map((route, index) => (
        <div
          key={route.id} // Unieke sleutel per route
          onClick={() => onRouteClick(route.id)} // Roep klikfunctie aan met de ID van de route
>>>>>>> demoBranch
          className={`
            flex items-center justify-between 
            p-4 rounded-lg border shadow-sm
            transition-colors duration-200 cursor-pointer
<<<<<<< HEAD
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
=======
            opacity-0 animate-fade-in
            animation-delay-${index * 75}ms
            ${
              selectedRouteId === route.id
                ? // Als geselecteerd: blauwe achtergrond en rand
                  "bg-blue-50 border-blue-400"
                : // Anders: witte achtergrond en grijze rand
                  "bg-white border-gray-200 hover:bg-gray-50"
            }
          `}
        >
          {/* Titel en afstand van de route */}
          <div>
            <h3 className="font-semibold text-gray-800">{route.title}</h3>
            <p className="text-sm text-gray-500">{route.distanceKm} km</p>
          </div>

          {/* Pijl naar rechts als visuele indicatie */}
          <span className="text-xl text-gray-400">&rarr;</span>
        </div>
      ))}

      {/* Inline animatie styles (zonder Tailwind config aanpassing) */}
      <style>{`
        @keyframes fade-in {
          0% {
            opacity: 0;
            transform: translateY(4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }

        ${routes
          .map(
            (_, i) => `
              .animation-delay-${i * 75}ms {
                animation-delay: ${i * 75}ms;
              }
            `
          )
          .join("")}
      `}</style>
>>>>>>> demoBranch
    </div>
  );
}

export default RouteList;
