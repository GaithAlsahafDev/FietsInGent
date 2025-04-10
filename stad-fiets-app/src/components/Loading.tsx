// src/components/Loading.tsx

import React from "react";

const Loading: React.FC = () => {
  return (
    // We gebruiken een flex layout zodat het in het midden van het scherm wordt geplaatst.
    <div className="flex items-center justify-center h-screen">
      {/* Spinner: de animate-spin klasse zorgt voor de animatie.
                     -ml-1 en mr-3 voegen zijmarges toe.
                     h-10 w-10 bepaalt de grootte.
                     text-blue-600: Kleur van de spinner (optioneel aanpasbaar). */}
      <svg
        className="animate-spin -ml-1 mr-3 h-10 w-10 text-blue-600"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        ></circle>
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
        ></path>
      </svg>
    </div>
  );
};

export default Loading;
