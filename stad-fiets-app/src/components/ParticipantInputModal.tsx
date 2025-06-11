import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Props voor de modaal:
// - onClose: functie om het modaal te sluiten
// - onConfirm: functie die wordt uitgevoerd bij geldige invoer
interface ParticipantInputModalProps {
  onClose: () => void;
  onConfirm: (count: number) => void;
}

function ParticipantInputModal({
  onClose,
  onConfirm,
}: ParticipantInputModalProps) {
  // Staat voor het invoerveld
  const [inputValue, setInputValue] = useState("");
  const [error, setError] = useState("");

  // React Router hook om te navigeren naar een andere pagina
  const navigate = useNavigate();

  // Wordt uitgevoerd wanneer op "Bevestigen" wordt geklikt
  const handleConfirm = () => {
    const parsed = parseInt(inputValue);

    // Valideer of de invoer een positief getal is
    if (isNaN(parsed) || parsed <= 0) {
      setError("Enter a valid positive number.");
      return;
    }

    // Sla het aantal deelnemers op in localStorage
    localStorage.setItem("NumberOfParticipants", parsed.toString());

    // Voer optionele bevestigingsactie uit
    onConfirm(parsed);

    // Navigeer naar de navigatiepagina
    navigate("/navigation");

    // Sluit het modaal (optioneel)
    onClose();
  };

  return (
    // Overlay voor de modaal (donkere achtergrond)
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
      <div className="bg-gray-700 rounded-lg shadow-lg p-6 w-80 text-white">
        <h2 className="text-xl font-bold mb-4">Number of Participants</h2>

        {/* Invoerveld voor het aantal deelnemers */}
        <input
          type="number"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="For example, 3"
          className="w-full border border-gray-500 rounded px-3 py-2 mb-2 bg-gray-800 text-white placeholder-gray-400"
        />

        {/* Foutmelding indien ongeldige invoer */}
        {error && <p className="text-red-400 text-sm mb-2">{error}</p>}

        {/* Knoppen om te annuleren of te bevestigen */}
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-500"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}

export default ParticipantInputModal;
