import React, { useState } from 'react';

const UserPage: React.FC = () => {
  // Simuleer login status (later vervangen door auth)
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [popupClosed, setPopupClosed] = useState(false);

  const handleClosePopup = () => {
    setPopupClosed(true);
  };

  const handleSuccessfulLogin = () => {
    setIsLoggedIn(true);
    setPopupClosed(false);
  };

  const user = {
    voornaam: 'Emma',
    achternaam: 'Peeters',
    email: 'emma.peeters@example.com',
    gsm: '0470 12 34 56',
    woonplaats: 'Gent',
    leeftijd: 24,
  };

  return (
    <div className="flex flex-col min-h-screen pb-20 bg-gradient-to-b from-blue-50 to-white items-center justify-start px-4">
      <div className="w-full max-w-md flex-grow mt-10">
        {!isLoggedIn ? (
          <>
            {!popupClosed ? (
              <AuthPopup
                onClose={handleClosePopup}
                onSuccess={handleSuccessfulLogin}
              />
            ) : (
              <div className="bg-white rounded-xl shadow-md p-6 text-center">
                <h1 className="text-xl font-semibold text-gray-800 mb-2">Je bent niet ingelogd</h1>
                <p className="text-gray-600 text-sm">Log in om je profiel te bekijken.</p>
                <button
                  onClick={() => setPopupClosed(false)}
                  className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Log in
                </button>
              </div>
            )}
          </>
        ) : (
          <>
            <header className="bg-white shadow-sm p-4 rounded-xl mb-6 text-center">
              <h1 className="text-2xl font-bold text-gray-800">Gebruikersprofiel</h1>
              <p className="text-sm text-gray-500">Welkom, {user.voornaam}!</p>
            </header>

            <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
              <ProfileRow label="Voornaam" value={user.voornaam} />
              <ProfileRow label="Achternaam" value={user.achternaam} />
              <ProfileRow label="E-mailadres" value={user.email} />
              <ProfileRow label="GSM" value={user.gsm} />
              <ProfileRow label="Woonplaats" value={user.woonplaats} />
              <ProfileRow label="Leeftijd" value={`${user.leeftijd} jaar`} />
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const ProfileRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex justify-between border-b pb-2 text-gray-700">
    <span className="font-medium">{label}</span>
    <span>{value}</span>
  </div>
);

// Login & Registratie venster
const AuthPopup: React.FC<{ onClose: () => void; onSuccess: () => void }> = ({
  onClose,
  onSuccess,
}) => {
  const [isLoginMode, setIsLoginMode] = useState(true);

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-sm relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-700 text-lg"
        >
          ×
        </button>

        <h2 className="text-xl font-semibold mb-4 text-center">
          {isLoginMode ? 'Log in' : 'Registreer'}
        </h2>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            onSuccess(); // simulatie van succesvolle login
          }}
        >
          {!isLoginMode && (
            <>
              <input type="text" placeholder="Voornaam" className="w-full p-2 border rounded" />
              <input type="text" placeholder="Achternaam" className="w-full p-2 border rounded" />
              <input type="number" placeholder="Leeftijd" className="w-full p-2 border rounded" />
              <input type="text" placeholder="GSM" className="w-full p-2 border rounded" />
              <input type="text" placeholder="Woonplaats" className="w-full p-2 border rounded" />
            </>
          )}
          <input type="email" placeholder="E-mailadres" className="w-full p-2 border rounded" />
          <input type="password" placeholder="Wachtwoord" className="w-full p-2 border rounded" />

          <button
            type="submit"
            className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
          >
            {isLoginMode ? 'Inloggen' : 'Registreren'}
          </button>
        </form>

        <p className="text-sm text-center mt-4">
          {isLoginMode ? (
            <>
              Nog geen account?{' '}
              <button
                onClick={() => setIsLoginMode(false)}
                className="text-blue-600 hover:underline"
              >
                Registreer hier
              </button>
            </>
          ) : (
            <>
              Al een account?{' '}
              <button
                onClick={() => setIsLoginMode(true)}
                className="text-blue-600 hover:underline"
              >
                Log in
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default UserPage;
