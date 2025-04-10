// src/components/RouteCard.tsx

import React, { useState } from "react";
import { getDaysAgo } from "../utils/timeUtils";

// RouteItem interface: Definieert de structuur van de gegevens die van de API (of fake data) voor elke route worden ontvangen.
export interface RouteItem {
  id: string;
  name: string;
  distance: string;
  date: string; // Datum in ISO-formaat
}

interface RouteCardProps {
  route: RouteItem;
  onShowDetails: (route: RouteItem) => void;
}

const RouteCard: React.FC<RouteCardProps> = ({ route, onShowDetails }) => {
  // State die controleert of de kaart wordt uitgebreid of niet
  const [expanded, setExpanded] = useState<boolean>(false);

  // Toggle actie om de kaart uit te breiden/sluiten bij klikken
  const handleCardClick = () => {
    setExpanded(!expanded);
  };

  // Wanneer op de knop "Show Details" wordt geklikt, worden de betreffende routegegevens naar de bovenliggende component verzonden
  const handleShowDetailsClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    // We gebruiken stopPropagation zodat de knopklik niet het klikgebeurtenis van de kaart triggert.
    e.stopPropagation();
    onShowDetails(route);
  };

  return (
    <div
      onClick={handleCardClick}
      className="flex flex-col bg-white rounded-md p-3 shadow-sm transition-all duration-300 cursor-pointer"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium text-base text-[#0e141b]">{route.name}</p>
          <p className="text-sm text-[#4e7397]">
            {route.distance} · {getDaysAgo(route.date)}
          </p>
        </div>
        <div className="text-[#0e141b]">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            fill="currentColor"
            viewBox="0 0 256 256"
          >
            <path d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm16-40a8,8,0,0,1-8,8,16,16,0,0,1-16-16V128a8,8,0,0,1,0-16,16,16,0,0,1,16,16v40A8,8,0,0,1,144,176ZM112,84a12,12,0,1,1,12,12A12,12,0,0,1,112,84Z" />
          </svg>
        </div>
      </div>
      {expanded && (
        <div className="mt-2">
          <button
            onClick={handleShowDetailsClick}
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Show Details
          </button>
        </div>
      )}
    </div>
  );
};

export default RouteCard;
