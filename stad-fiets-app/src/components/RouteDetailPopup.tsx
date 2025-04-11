// src/components/RouteDetailPopup.tsx
import React from "react";
import { RouteItem } from "./RouteCard";

interface RouteDetailPopupProps {
  route: RouteItem;
  onClose: () => void;
}

// RouteDetailPopup component: Toont de geselecteerde route-informatie in een modaal venster.
const RouteDetailPopup: React.FC<RouteDetailPopupProps> = ({
  route,
  onClose,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
      {/* Modaal venster: wit, afgeronde hoeken en interne opvulling */}
      <div className="bg-white rounded-md p-6 w-96">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-[#0e141b]">Route Details</h3>
          {/* Sluitknop */}
          <button
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800 text-2xl"
          >
            &times;
          </button>
        </div>
        <div>
          {/* Route detailinformatie */}
          <p>
            <span className="font-semibold">Naam: </span>
            {route.name}
          </p>
          <p>
            <span className="font-semibold">Afstand: </span>
            {route.distance}
          </p>
          <p>
            <span className="font-semibold">Datum: </span>
            {new Date(route.date).toLocaleString()}
          </p>
          {/* Hier kunnen extra details over de route worden toegevoegd talha */}
        </div>
      </div>
    </div>
  );
};
export default RouteDetailPopup;
