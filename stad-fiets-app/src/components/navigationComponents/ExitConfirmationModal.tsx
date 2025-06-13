/**
 * Modal om te bevestigen dat de gebruiker zijn reis wil verlaten
 */

// Props voor de modal
interface Props {
  onConfirm: () => void; // Wordt aangeroepen als gebruiker bevestigt
  onCancel: () => void;  // Wordt aangeroepen als gebruiker annuleert
}

export default function ExitConfirmationModal({ onConfirm, onCancel }: Props) {
  return (
    // Donkere overlay over de hele pagina
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      {/* Modal box */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        
        {/* Rode header met waarschuwing */}
        <div className="bg-gradient-to-r from-red-500 to-red-600 px-6 py-4 text-white">
          <h2 className="text-xl font-bold">Exit Journey</h2>
          <p className="text-red-100 dark:text-red-300 text-sm mt-1">Are you sure you want to leave?</p>
        </div>

        {/* Waarschuwingstekst */}
        <div className="p-6">
          <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed">
            Are you sure you want to return to the home page? 
            <span className="font-medium text-red-600 dark:text-red-400"> All journey data will be lost</span> and cannot be recovered.
          </p>
        </div>

        {/* Knoppen */}
        <div className="px-6 pb-6 flex gap-3">
          {/* Blijven knop */}
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            Stay Here
          </button>
          {/* Verlaten knop */}
          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-3 bg-red-500 dark:bg-red-600 text-white rounded-xl font-medium hover:bg-red-600 dark:hover:bg-red-700 transition-colors duration-200 shadow-lg"
          >
            Exit Journey
          </button>
        </div>
      </div>
    </div>
  );
}