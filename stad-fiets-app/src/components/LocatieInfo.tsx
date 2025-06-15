import React, { useState } from "react";
import { Project } from "../hooks/useRouteData";


interface LocatieInfoProps {
  locatie: Project;
  onClose: () => void; 
}

const LocatieInfo: React.FC<LocatieInfoProps> = ({ locatie, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="max-h-screen overflow-y-auto">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
          {/* titel en de button */}
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">{locatie.name}</h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* LOCATIE INFO */}
          <div className="space-y-4">
            {/* Foto */}
            {locatie.photoUrl && (
              <div className="flex justify-center">
                <img
                  src={locatie.photoUrl}
                  alt={`Foto van ${locatie.name}`}
                  className="w-40 h-40 object-cover rounded-md mb-2"
                />
              </div>
            )}

            {/* Type locatie */}
            <div>
              <h3 className="font-semibold text-gray-700 dark:text-gray-200">Type locatie</h3>
              <p className="text-gray-600 dark:text-gray-300">{locatie.siteType}</p>
            </div>

            {/* Toegangsprijs */}
            <div>
              <h3 className="font-semibold text-gray-700 dark:text-gray-200">Toegangsprijs</h3>
              <p className="text-gray-600 dark:text-gray-300">
                {locatie.entryFee === null ? "Gratis" : `€${locatie.entryFee}`}
              </p>
            </div>

            {/* Toegankelijkheid */}
            <div>
              <h3 className="font-semibold text-gray-700 dark:text-gray-200">Toegankelijkheid</h3>
              <p className="text-gray-600 dark:text-gray-300">{locatie.accessibility}</p>
            </div>

            {/* Adres */}
            <div>
              <h3 className="font-semibold text-gray-700 dark:text-gray-200">Adres</h3>
              <p className="text-gray-600 dark:text-gray-300">{locatie.adressAsString}</p>
            </div>

            {/* Beschrijving */}
            <div>
              <h3 className="font-semibold text-gray-700 dark:text-gray-200">Beschrijving</h3>
              <p className="text-gray-600 dark:text-gray-300">{locatie.description}</p>
            </div>
          </div>

          {/* button */}
          <div className="mt-6 flex justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
            >
              Sluiten
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocatieInfo;