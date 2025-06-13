import { useState } from "react";
import ParticipantInputModal from "./ParticipantInputModal";

// Props voor de StartNavigationButton:
// - enabled: bepaalt of de knop ingeschakeld is
interface StartNavigationButtonProps {
  enabled: boolean;
}

function StartNavigationButton({ enabled }: StartNavigationButtonProps) {
  // Houdt bij of het modaal zichtbaar is
  const [showModal, setShowModal] = useState(false);

  // Wordt uitgevoerd wanneer het aantal deelnemers is bevestigd
  const handleConfirmParticipants = (count: number) => {
    console.log("Aantal deelnemers bevestigd:", count);
    // Je kunt hier extra logica toevoegen indien nodig
  };

  return (
    <div className="px-4">
      {/* De knop om de navigatie te starten */}
      <button
        disabled={!enabled} // Alleen klikbaar als enabled true is
        onClick={() => setShowModal(true)} // Toon modaal bij klik
        className={`
          w-full py-3 rounded-full text-lg font-semibold 
          transition-colors duration-200 mb-4
          ${enabled
            ? "bg-blue-500 text-white hover:bg-blue-600 dark:bg-blue-500 dark:hover:bg-blue-600"
            : "bg-gray-300 text-gray-500 dark:bg-gray-600 dark:text-gray-400 cursor-not-allowed"
          }
        `}
      >
        Start Navigation
      </button>

      {/* Toon het modaal alleen als de knop actief is én de gebruiker erop klikt */}
      {enabled && showModal && (
        <ParticipantInputModal
          onClose={() => setShowModal(false)} // Sluit modaal
          onConfirm={handleConfirmParticipants} // Callback bij bevestiging
        />
      )}
    </div>
  );
}

export default StartNavigationButton;
