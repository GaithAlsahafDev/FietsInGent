import React, { useState } from "react";

// Definieer het type locatie-informatie
export interface ProjectData {
  projectId: number;
  naam: string;
  beschrijving: string;
  gpsBreedtegraad: number;
  gpsLengtegraad: number;
  toegangsprijs: string | null;
  toegankelijkheid: string;
  // ...andere velden die in de API aanwezig zijn
}

interface LocatieInfoProps {
  locatie: ProjectData;
  onSluiten: () => void; 
}

const LocatieInfo: React.FC<LocatieInfoProps> = ({ locatie, onSluiten }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl max-w-md w-full p-6">
        {/* Titel en sluitknop */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">{locatie.naam}</h2>
          <button
            onClick={onSluiten}
            className="text-gray-500 hover:text-gray-700"
            aria-label="Venster sluiten"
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

        {/* LOCATIE-INFORMATIE */}
        <div className="space-y-4">
          {/* Toegangsprijs sectie */}
          <div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-300">Toegangsprijs</h3>
            <p className="text-gray-600 dark:text-gray-400">
              {locatie.toegangsprijs || "Gratis toegang"}
            </p>
          </div>

          {/* Toegankelijkheid sectie */}
          <div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-300">Toegankelijkheid</h3>
            <p className="text-gray-600 dark:text-gray-400">{locatie.toegankelijkheid}</p>
          </div>

          {/* Beschrijving sectie */}
          <div>
            <h3 className="font-semibold text-gray-700 dark:text-gray-300">Beschrijving</h3>
            <p className="text-gray-600 dark:text-gray-400">{locatie.beschrijving}</p>
          </div>
        </div>

        {/* Sluitknop */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onSluiten}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
          >
            Sluiten
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocatieInfo;
