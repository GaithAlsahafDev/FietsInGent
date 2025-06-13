import React from "react";
import { getDaysAgo } from "../utils/timeUtils";

// Interface voor één enkele route inclusief optionele details
export interface RouteDetails {
  locaties: string[];
  aantalPersonen: number;
  duur: number; // in minuten
  toegankelijkheid: string;
}

export interface RouteItem {
  routeId: number;
  name: string;
  distance: number;
  description: string;
  date: string;
  time: string;
  details: RouteDetails;
}

interface RouteCardProps {
  route: RouteItem;
  onShowDetails: (route: RouteItem) => void;
}

/**
 * `RouteCard` component toont een compacte weergave van een route.
 * - Titel, afstand en datum worden getoond.
 * - Info-knop opent een detail-popup via `onShowDetails`.
 * - Animatie werkt zowel op desktop (hover) als mobiel (active).
 */
const RouteCard: React.FC<RouteCardProps> = ({ route, onShowDetails }) => {
  // Bij klikken op het info-icoon: open detail popup
  const handleInfoClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation(); // Voorkomt dat kaart zelf klikt
    onShowDetails(route);
  };

  return (
    // Hoofdcontainer met animaties bij hover/touch
    <div className="flex flex-col bg-white dark:bg-gray-800 rounded-md p-3 shadow-sm transition active:scale-[0.99] cursor-default">
      {/* Rij met titel links en info-knop rechts */}
      <div className="flex items-center justify-between">
        {/* Titel + afstand + datum */}
        <div>
          <p className="font-medium text-base text-[#0e141b] dark:text-gray-100">{route.name}</p>
          <p className="text-sm text-[#4e7397] dark:text-gray-400">
            {route.distance} km · {getDaysAgo(route.date)}
          </p>
        </div>

        {/* Info-knop met achtergrondanimatie (hover én active) */}
        <button
          onClick={handleInfoClick}
          className="text-[#0e141b] dark:text-gray-100 bg-blue-50 dark:bg-gray-700 rounded-full p-2 transition 
                     hover:text-blue-600 dark:hover:text-blue-400 hover:scale-105 active:scale-95"
        >
          {/* ℹ️ SVG icoon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            fill="currentColor"
            viewBox="0 0 256 256"
          >
            <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default RouteCard;
