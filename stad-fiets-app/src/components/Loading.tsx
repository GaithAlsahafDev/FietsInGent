import React from "react";

const Loading: React.FC = () => {
  const text = "even geduld";

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh]">
      <svg
        className="animate-spin h-10 w-10 text-blue-600 dark:text-blue-400 mb-4"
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

      <div className="flex space-x-1 text-lg text-red-600 dark:text-red-400 font-semibold">
        {text.split("").map((char, index) => (
          <span
            key={index}
            className="opacity-0 animate-fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {char}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes fade-in {
          0% { opacity: 0; transform: translateY(10px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        .animate-fade-in {
          animation: fade-in 0.4s forwards;
        }
      `}</style>
    </div>
  );
};

export default Loading;
