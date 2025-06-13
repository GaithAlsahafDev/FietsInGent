import { useState } from "react";

/**
 * Modal voor feedback aan het einde van een reis
 */

// Props voor de feedback modal
interface Props {
  onSubmit: (feedback: string) => void; // Wordt aangeroepen bij versturen feedback
  onSkip: () => void;                   // Wordt aangeroepen bij overslaan feedback
}

export default function FeedbackModal({ onSubmit, onSkip }: Props) {
  // State voor de feedback tekst
  const [feedback, setFeedback] = useState("");

  return (
    // Donkere overlay over de hele pagina
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      {/* Modal box */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-md w-full mx-4 overflow-hidden">
        
        {/* Groene header voor succesvol voltooide reis */}
        <div className="bg-gradient-to-r from-green-500 to-green-600 px-6 py-4 text-white">
          <h2 className="text-xl font-bold">🎉 Journey Complete!</h2>
          <p className="text-green-100 dark:text-green-200 text-sm mt-1">Would you like to add feedback?</p>
        </div>

        {/* Feedback invoer sectie */}
        <div className="p-6">
          {/* Label voor textarea */}
          <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-3">
            Share your experience (optional):
          </label>
          {/* Tekstgebied voor feedback */}
          <textarea
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Tell us about your cycling journey..."
            className="w-full h-24 px-3 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 placeholder-gray-500 dark:placeholder-gray-400 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none text-sm"
            maxLength={500}
          />
          {/* Karakterteller */}
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1 text-right">
            {feedback.length}/500 characters
          </div>
        </div>

        {/* Actieknoppen */}
        <div className="px-6 pb-6 flex gap-3">
          {/* Overslaan knop */}
          <button
            onClick={onSkip}
            className="flex-1 px-4 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors duration-200"
          >
            Skip Feedback
          </button>
          {/* Versturen knop */}
          <button
            onClick={() => onSubmit(feedback)}
            className="flex-1 px-4 py-3 bg-green-500 dark:bg-green-600 text-white rounded-xl font-medium hover:bg-green-600 dark:hover:bg-green-700 transition-colors duration-200 shadow-lg"
          >
            Add Feedback
          </button>
        </div>
      </div>
    </div>
  );
}