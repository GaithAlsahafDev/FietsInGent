import React, { useState } from 'react';
import { useUserAuth } from '../hooks/useUserAuth'; // pas dit pad aan naar waar je hook staat
import AuthPopup from '../components/AuthPopup';     // pas dit ook aan indien nodig

const UserPage: React.FC = () => {
  const { currentUser, isLoggedIn, login, register } = useUserAuth();
  const [showAuthPopup, setShowAuthPopup] = useState(!isLoggedIn);

  const handleAuthSuccess = () => {
    setShowAuthPopup(false);
  };

  const handleAuthCancel = () => {
    setShowAuthPopup(true); // blijft open tenzij login of registratie gelukt is
  };

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-gradient-to-b from-blue-50 to-white items-center justify-start">
      <div className="w-full max-w-md flex-grow">
        <header className="bg-white shadow-sm p-4 mb-4">
          <h1 className="text-2xl font-bold text-gray-800 text-center">Profielpagina</h1>
        </header>

        {showAuthPopup && !isLoggedIn && (
          <AuthPopup
            onSuccess={handleAuthSuccess}
            onCancel={handleAuthCancel}
            onLogin={login}
            onRegister={register}
          />
        )}

        {!isLoggedIn && !showAuthPopup && (
          <p className="text-center text-red-500">Je moet inloggen om je profiel te bekijken.</p>
        )}

        {isLoggedIn && currentUser && (
          <div className="bg-white shadow-md rounded-xl p-6 mx-4">
            <h2 className="text-xl font-semibold mb-4">Welkom, {currentUser.voornaam}!</h2>
            <p><strong>Naam:</strong> {currentUser.voornaam} {currentUser.achternaam}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
            <p><strong>GSM:</strong> {currentUser.gsm}</p>
            <p><strong>Woonplaats:</strong> {currentUser.woonplaats}</p>
            <p><strong>Leeftijd:</strong> {currentUser.leeftijd}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserPage;
