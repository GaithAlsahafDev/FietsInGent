import React, { useState, useEffect } from 'react';

interface AuthPopupProps {
  autoOpen?: boolean;
  onSuccess: () => void;
  onCancel: () => void;
  onLogin: (email: string, password: string) => { success: boolean; message: string };
  onRegister: (userData: {
    voornaam: string;
    achternaam: string;
    email: string;
    wachtwoord: string;
    gsm: string;
    woonplaats: string;
    geboortedatum: string;
  }) => { success: boolean; message: string };
}

const AuthPopup: React.FC<AuthPopupProps> = ({
  autoOpen = false,
  onSuccess,
  onCancel,
  onLogin,
  onRegister,
}) => {
  const [showModal, setShowModal] = useState(autoOpen);
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState('');

  const [formData, setFormData] = useState({
    voornaam: '',
    achternaam: '',
    email: '',
    wachtwoord: '',
    gsm: '',
    woonplaats: '',
    geboortedatum: '',
  });

  useEffect(() => {
    if (autoOpen) setShowModal(true);
  }, [autoOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const result = onLogin(formData.email, formData.wachtwoord);
      if (result.success) {
        setShowModal(false);
        onSuccess();
      } else {
        setError(result.message);
      }
    } else {
      const result = onRegister(formData);
      if (result.success) {
        setShowModal(false);
        onSuccess();
      } else {
        setError(result.message);
      }
    }
  };

  const handleClose = () => {
    setShowModal(false);
    onCancel();
  };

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
              onClick={handleClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl font-bold"
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold text-center mb-4">
              {isLogin ? 'Login' : 'Registreren'}
            </h2>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
  {!isLogin && (
    <>
      <div className="flex flex-col">
        <label htmlFor="voornaam" className="text-sm font-medium text-gray-700">Voornaam</label>
        <input
          className="input"
          type="text"
          id="voornaam"
          name="voornaam"
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="achternaam" className="text-sm font-medium text-gray-700">Achternaam</label>
        <input
          className="input"
          type="text"
          id="achternaam"
          name="achternaam"
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="gsm" className="text-sm font-medium text-gray-700">GSM nummer</label>
        <input
          className="input"
          type="tel"
          id="gsm"
          name="gsm"
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="woonplaats" className="text-sm font-medium text-gray-700">Woonplaats</label>
        <input
          className="input"
          type="text"
          id="woonplaats"
          name="woonplaats"
          onChange={handleInputChange}
          required
        />
      </div>

      <div className="flex flex-col">
        <label htmlFor="geboortedatum" className="text-sm font-medium text-gray-700">Geboortedatum</label>
        <input
          className="input"
          type="date"
          id="geboortedatum"
          name="geboortedatum"
          onChange={handleInputChange}
          required
        />
      </div>
    </>
  )}

  <div className="flex flex-col">
    <label htmlFor="email" className="text-sm font-medium text-gray-700">E-mailadres</label>
    <input
      className="input"
      type="email"
      id="email"
      name="email"
      onChange={handleInputChange}
      required
    />
  </div>

  <div className="flex flex-col">
    <label htmlFor="wachtwoord" className="text-sm font-medium text-gray-700">Wachtwoord</label>
    <input
      className="input"
      type="password"
      id="wachtwoord"
      name="wachtwoord"
      onChange={handleInputChange}
      required
    />
  </div>

  {error && <p className="text-red-500 text-sm text-center">{error}</p>}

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
