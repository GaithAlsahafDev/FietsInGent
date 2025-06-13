
import React from "react";
import AuthPopup from "../components/AuthPopup";
import { useAuth } from "../context/AuthContext";

const UserPage: React.FC = () => {
  const {
    isLoggedIn,
    currentUser,
    login,
    register,
    logout,
    showAuth,
    openAuthPopup,
    closeAuthPopup,
  } = useAuth();

  return (
    <div className="flex flex-col min-h-screen pb-20 p-6 
                  bg-gradient-to-b from-blue-50 to-white 
                  dark:from-gray-800 dark:to-gray-900 
                  text-gray-900 dark:text-gray-100 
                  items-center justify-start">
      <div className="w-full max-w-md flex-grow">
        {/* <header className="bg-white shadow-sm p-4 mb-6 w-full rounded-lg flex flex-col items-center">
          <h1 className="text-2xl font-bold text-gray-800 text-center">Mijn Profiel</h1> 
        </header> */}

        {!isLoggedIn && (
          <>
            {showAuth && (
              <AuthPopup
                autoOpen={true}
                onCancel={closeAuthPopup}
                onSuccess={closeAuthPopup}
                onLogin={login}
                onRegister={register}
              />
            )}

            {!showAuth && (
              <>
                <p className="text-center text-gray-600 dark:text-gray-400 mt-4">
                  Je moet eerst inloggen om je profielpagina te kunnen bekijken.
                </p>
                <button
                  onClick={openAuthPopup}
                  className="bg-blue-600 text-white px-4 py-2 mb-4 rounded-lg hover:bg-blue-700 transition"
                >
                  Login / Registreer
                </button>
              </>
            )}
          </>
        )}

        {isLoggedIn && currentUser && (
          <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-md space-y-4">
            <p><strong>Voornaam:</strong> {currentUser.firstName}</p>
            <p><strong>Achternaam:</strong> {currentUser.name}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
            <p><strong>GSM:</strong> {currentUser.phone}</p>
            <p><strong>Woonplaats:</strong> {currentUser.residence}</p>
            <p><strong>Geboortedatum:</strong> {currentUser.birthDate.slice(0, -9)}</p>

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
