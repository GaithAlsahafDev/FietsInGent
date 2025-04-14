import React, { useState, useEffect } from 'react';

interface AuthPopupProps {
  autoOpen?: boolean;
}

const AuthPopup: React.FC<AuthPopupProps> = ({ autoOpen = false }) => {
  const [showModal, setShowModal] = useState(autoOpen);
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    if (autoOpen) setShowModal(true);
  }, [autoOpen]);

  return (
    <>
      {!autoOpen && (
        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-md hover:bg-blue-700 transition"
        >
          Login / Registreer
        </button>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold text-center mb-4">
              {isLogin ? 'Login' : 'Registreren'}
            </h2>

            <form className="flex flex-col gap-3">
              {!isLogin && (
                <>
                  <input className="input" type="text" placeholder="Voornaam" required />
                  <input className="input" type="text" placeholder="Achternaam" required />
                  <input className="input" type="tel" placeholder="GSM nummer" required />
                  <input className="input" type="text" placeholder="Woonplaats" required />
                  <input className="input" type="number" placeholder="Leeftijd" required />
                </>
              )}

              <input className="input" type="email" placeholder="E-mailadres" required />
              <input className="input" type="password" placeholder="Wachtwoord" required />

              <button
                type="submit"
                className="bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
              >
                {isLogin ? 'Inloggen' : 'Account aanmaken'}
              </button>
            </form>

            <p className="text-center mt-4 text-sm">
              {isLogin ? (
                <>
                  Nog geen account?{' '}
                  <span
                    className="text-blue-600 hover:underline cursor-pointer"
                    onClick={() => setIsLogin(false)}
                  >
                    Registreer hier
                  </span>
                </>
              ) : (
                <>
                  Al een account?{' '}
                  <span
                    className="text-blue-600 hover:underline cursor-pointer"
                    onClick={() => setIsLogin(true)}
                  >
                    Log in
                  </span>
                </>
              )}
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default AuthPopup;
