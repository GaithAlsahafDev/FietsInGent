import React from "react";
import { RouteItem } from "./RouteCard";

// Props: geselecteerde route + sluitfunctie
interface RouteDetailPopupProps {
  route: RouteItem;
  onClose: () => void;
}

const RouteDetailPopup: React.FC<RouteDetailPopupProps> = ({
  route,
  onClose,
}) => {
  // Functie om de route opnieuw te starten (voor demo-alert)
  const handleRestartClick = () => {
    alert(`Je gaat opnieuw starten met: ${route.name}`);
  };

  return (
    // Overlay op het hele scherm (achtergrond donker)
    <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-black dark:bg-opacity-70 flex items-center justify-center z-50">
      {/* Inhoud van de popup met animatie */}
      <div className="bg-white dark:bg-gray-800 rounded-md p-6 w-96 transform transition-all duration-300 scale-95 opacity-0 animate-popup-enter">
        {/* Titel en sluitknop */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">{route.name}</h3>
          <button
            onClick={onClose}
            className="text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 text-2xl"
          >
            &times;
          </button>
        </div>

        {/* Algemene route-informatie */}
        <div className="space-y-2 text-sm text-gray-900 dark:text-gray-100">
          <p>
            <span className="font-semibold text-gray-800 dark:text-gray-300">Naam: </span>
            {route.name}
          </p>
          <p>
            <span className="font-semibold text-gray-800 dark:text-gray-300">Afstand: </span>
            {route.distance}
          </p>
          <p>
            <span className="font-semibold text-gray-800 dark:text-gray-300">Datum: </span>
            {new Date(route.date).toLocaleDateString("nl-BE")}
          </p>
          <p>
            <span className="font-semibold text-gray-800 dark:text-gray-300">Tijd: </span>
            {route.time}
          </p>

          {/* Extra details alleen tonen als beschikbaar */}
          {route.details && (
            <>
              {/* Lijst van locaties */}
              <div>
                <span className="font-semibold text-gray-800 dark:text-gray-300">Locaties: </span>
                <ul className="list-disc list-inside ml-2 mt-1 text-gray-700 dark:text-gray-300">
                  {route.details.locaties.map((loc, i) => (
                    <li key={i}>{loc}</li>
                  ))}
                </ul>
              </div>

              {/* Aantal personen */}
              <p>
                <span className="font-semibold text-gray-800 dark:text-gray-300">Aantal personen: </span>
                {route.details.aantalPersonen}
              </p>

              {/* Duur van de route */}
              <p>
                <span className="font-semibold text-gray-800 dark:text-gray-300">Duur: </span>
                {route.details.duur} minuten
              </p>

              {/* Toegankelijkheidsinformatie */}
              <p>
                <span className="font-semibold text-gray-800 dark:text-gray-300">Toegankelijkheid: </span>
                {route.details.toegankelijkheid}
              </p>
            </>
          )}
        </div>
      </div>

      {/* CSS animatie voor binnenkomen (scale + fade) */}
      <style>{`
        @keyframes popup-enter {
          0% {
            transform: scale(0.9);
            opacity: 0;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-popup-enter {
          animation: popup-enter 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default RouteDetailPopup;
