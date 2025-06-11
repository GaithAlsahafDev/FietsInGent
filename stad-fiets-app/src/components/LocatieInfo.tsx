import React, { useState } from "react";

// Definieer het type locatie-informatie
interface LocatieData {
  naam: string;
  toegangsprijs: string;
  toegankelijkheid: string;
  beschrijving: string;
}

interface LocatieInfoProps {
  locatie: LocatieData;
  onClose: () => void;
}

const LocatieInfo: React.FC<LocatieInfoProps> = ({ locatie, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div
        className="rounded-lg shadow-xl max-w-md w-full p-6"
        style={{ backgroundColor: "var(--color-card-background)" }}
      >
        {/* titel en de button */}
        <div className="flex justify-between items-center mb-4">
          <h2
            className="text-xl font-bold"
            style={{ color: "var(--color-text-primary)" }}
          >
            {locatie.naam}
          </h2>
          <button
            onClick={onClose}
            className="hover:text-gray-700"
            style={{ color: "var(--color-text-secondary)" }}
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
          {/* Toegangsprijs */}
          <div>
            <h3
              className="font-semibold"
              style={{ color: "var(--color-text-primary)" }}
            >
              Toegangsprijs
            </h3>
            <p style={{ color: "var(--color-text-secondary)" }}>
              {locatie.toegangsprijs}
            </p>
          </div>

          {/* Toegankelijkheid */}
          <div>
            <h3
              className="font-semibold"
              style={{ color: "var(--color-text-primary)" }}
            >
              Toegankelijkheid
            </h3>
            <p style={{ color: "var(--color-text-secondary)" }}>
              {locatie.toegankelijkheid}
            </p>
          </div>

          {/* Beschrijving */}
          <div>
            <h3
              className="font-semibold"
              style={{ color: "var(--color-text-primary)" }}
            >
              Beschrijving
            </h3>
            <p style={{ color: "var(--color-text-secondary)" }}>
              {locatie.beschrijving}
            </p>
          </div>
        </div>

        {/* button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded hover:bg-blue-700 transition-colors"
            style={{
              backgroundColor: "var(--color-button-primary-bg)",
              color: "var(--color-button-primary-text)",
            }}
          >
            Sluiten
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocatieInfo;
