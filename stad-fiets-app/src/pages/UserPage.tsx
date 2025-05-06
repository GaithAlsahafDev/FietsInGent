import { useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion"; // animasyon için

const UserPage: React.FC = () => {
  const {
    isLoggedIn,
    currentUser,
    logout,
    openAuthPopup,
    popupManuallyClosed,
  } = useAuth();

  useEffect(() => {
    if (!isLoggedIn && !popupManuallyClosed) {
      openAuthPopup();
    }
  }, [isLoggedIn, popupManuallyClosed]);

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-gradient-to-b from-blue-50 to-white items-center justify-start p-6">
      <div className="w-full max-w-md flex-grow">
        {!isLoggedIn && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center justify-center h-[60vh] gap-4"
          >
            <p className="text-center text-gray-600 text-lg">
              Je moet eerst inloggen om je profielpagina te kunnen bekijken.
            </p>
            <button
              onClick={openAuthPopup}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full shadow-md transition-all duration-300 hover:scale-105"
            >
              Login / Registreer
            </button>
          </motion.div>
        )}

        {isLoggedIn && currentUser && (
          <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
            <p>
              <strong>Voornaam:</strong> {currentUser.voornaam}
            </p>
            <p>
              <strong>Achternaam:</strong> {currentUser.achternaam}
            </p>
            <p>
              <strong>Email:</strong> {currentUser.email}
            </p>
            <p>
              <strong>GSM:</strong> {currentUser.gsm}
            </p>
            <p>
              <strong>Woonplaats:</strong> {currentUser.woonplaats}
            </p>
            <p>
              <strong>Geboortedatum:</strong> {currentUser.geboortedatum}
            </p>

            <button
              onClick={logout}
              className="mt-4 bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition"
            >
              Uitloggen
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserPage;
