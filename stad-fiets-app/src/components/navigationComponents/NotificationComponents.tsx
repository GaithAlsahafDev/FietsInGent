import { Waypoint } from "../../hooks/useRouteData";

/**
 * Notificatie componenten voor tijdens de fietsreis
 */

// Notificatie die wordt getoond wanneer de reis begint
export function StartNotification() {
  return (
    // Vaste positie bovenaan het scherm met animatie
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center animate-slide-down">
      {/* Notificatie kaart met blur effect */}
      <div className="w-full max-w-md mx-4 mt-4 
                      bg-white/95 dark:bg-gray-800/95 
                      backdrop-blur-md rounded-2xl shadow-lg 
                      border border-gray-200/50 dark:border-gray-600/50 
                      px-6 py-4">
        <div className="flex items-center space-x-3">
          {/* Groene cirkel met fiets emoji */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
              <span className="text-white text-lg">🚴‍♂️</span>
            </div>
          </div>
          {/* Tekst inhoud */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
              Route Started!
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-300">
              You have reached the starting point. Enjoy your ride!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Props voor waypoint notificatie
interface WaypointNotificationProps {
  waypoint: Waypoint; // Het waypoint dat is bereikt
}

// Notificatie die wordt getoond bij het bereiken van een waypoint
export function WaypointNotification({ waypoint }: WaypointNotificationProps) {
  return (
    // Vaste positie bovenaan het scherm met animatie
    <div className="fixed top-0 left-0 w-full z-50 flex justify-center animate-slide-down">
      {/* Notificatie kaart met blur effect */}
      <div className="w-full max-w-md mx-4 mt-4 
                      bg-white/95 dark:bg-gray-800/95 
                      backdrop-blur-md rounded-2xl shadow-lg 
                      border border-gray-200/50 dark:border-gray-600/50 
                      px-6 py-4">
        <div className="flex items-center space-x-3">
          {/* Blauwe cirkel met locatie emoji */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-blue-500 dark:bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white text-lg">📍</span>
            </div>
          </div>
          {/* Tekst inhoud met waypoint beschrijving */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-gray-100 truncate">
              Waypoint Reached!
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2">
              {waypoint.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
