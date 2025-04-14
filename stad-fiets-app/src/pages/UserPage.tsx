import React, { useState } from 'react';
import AuthPopup from '../components/AuthPopup';

interface User {
  voornaam: string;
  achternaam: string;
  email: string;
  wachtwoord: string;
  gsm: string;
  woonplaats: string;
  geboortedatum: string;
}

const UserPage: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showPopup, setShowPopup] = useState(true);
  const [userDB, setUserDB] = useState<User[]>([
    {
      voornaam: 'Pieter',
      achternaam: 'Peeters',
      email: 'pieter@gmail.com',
      wachtwoord: 'Wachtwoord123',
      gsm: '0479123456',
      woonplaats: 'Gent',
      geboortedatum: '1990-06-15',
    },
  ]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const handleLogin = (email: string, password: string) => {
    const user = userDB.find(
      (u) => u.email === email && u.wachtwoord === password
    );
    if (user) {
      setCurrentUser(user);
      return { success: true };
    } else {
      return { success: false, message: 'Ongeldige inloggegevens' };
    }
  };

  const handleRegister = (newUser: User) => {
    const bestaatAl = userDB.some((u) => u.email === newUser.email);
    if (bestaatAl) {
      return { success: false, message: 'E-mailadres al in gebruik' };
    } else {
      setUserDB((prev) => [...prev, newUser]);
      setCurrentUser(newUser);
      return { success: true };
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setShowPopup(false);
  };

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-gradient-to-b from-blue-50 to-white items-center justify-start p-6">
      <div className="w-full max-w-md flex-grow">
        <header className="bg-white shadow-sm p-4 mb-6 w-full rounded-lg flex flex-col items-center">
          <h1 className="text-2xl font-bold text-gray-800 text-center">Mijn Profiel</h1>
        </header>

        {!isLoggedIn && (
          <>
            

            {showPopup && (
              <AuthPopup
                autoOpen={true}
                onCancel={() => setShowPopup(false)}
                onSuccess={() => {
                  setIsLoggedIn(true);
                  setShowPopup(false);
                }}
                onLogin={handleLogin}
                onRegister={handleRegister}
              />
            )}

            {!showPopup && (
              <p className="text-center text-gray-600 mt-4">
                Je moet eerst inloggen om je profielpagina te kunnen bekijken.
              </p>
            )}

          {!showPopup && (
              <button
                onClick={() => setShowPopup(true)}
                className="bg-blue-600 text-white px-4 py-2 mb-4 rounded-lg hover:bg-blue-700 transition"
              >
                Login / Registreer
              </button>
            )}
          </>
        )}

        {isLoggedIn && currentUser && (
          <div className="bg-white p-6 rounded-xl shadow-md space-y-4">
            <p><strong>Voornaam:</strong> {currentUser.voornaam}</p>
            <p><strong>Achternaam:</strong> {currentUser.achternaam}</p>
            <p><strong>Email:</strong> {currentUser.email}</p>
            <p><strong>GSM:</strong> {currentUser.gsm}</p>
            <p><strong>Woonplaats:</strong> {currentUser.woonplaats}</p>
            <p><strong>Geboortedatum:</strong> {currentUser.geboortedatum}</p>

            <button
              onClick={handleLogout}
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
