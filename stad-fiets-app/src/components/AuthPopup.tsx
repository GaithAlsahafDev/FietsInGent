import React, { useState, useEffect } from 'react';

interface AuthPopupProps {
  autoOpen?: boolean;
  onSuccess: () => void;
  onCancel: () => void;
  onLogin: (email: string, password: string) => Promise<{ success: boolean; message?: string }>;
  onRegister: (userData: {
    firstName: string;
    name: string;
    email: string;
    password: string;
    phone: string;
    residence: string;
    birthDate: string;
  }) => Promise<{ success: boolean; message?: string }>;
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
    firstName: '',
    name: '',
    email: '',
    password: '',
    phone: '',
    residence: '',
    birthDate: '',
  });

  useEffect(() => {
    if (autoOpen) setShowModal(true);
  }, [autoOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const result = await onLogin(formData.email, formData.password);
      if (result.success) {
        setShowModal(false);
        onSuccess();
      } else {
        setError(result.message || '');
      }
    } else {
      const result = await onRegister(formData);
      if (result.success) {
        setShowModal(false);
        onSuccess();
      } else {
        setError(result.message || '');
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
          <div
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg w-full max-w-md p-6 relative overflow-y-auto"
            style={{ maxHeight: "calc(100vh - 4rem)", scrollbarWidth: "none" }}
          >
            <button
              onClick={handleClose}
              className="absolute top-3 right-3 text-gray-500 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 text-xl font-bold"
            >
              &times;
            </button>

            <h2 className="text-2xl font-bold text-center mb-4 text-gray-900 dark:text-gray-100">
              {isLogin ? 'Login' : 'Registreren'}
            </h2>

            <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
              {!isLogin && (
                <>
                  <div className="flex flex-col">
                    <label htmlFor="firstName" className="text-sm font-medium text-gray-700 dark:text-gray-300">Voornaam</label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      onChange={handleInputChange}
                      required
                      className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Achternaam</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      onChange={handleInputChange}
                      required
                      className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="phone" className="text-sm font-medium text-gray-700 dark:text-gray-300">phone nummer</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      onChange={handleInputChange}
                      required
                      className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="residence" className="text-sm font-medium text-gray-700 dark:text-gray-300">Residence</label>
                    <input
                      type="text"
                      id="residence"
                      name="residence"
                      onChange={handleInputChange}
                      required
                      className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div className="flex flex-col">
                    <label htmlFor="birthDate" className="text-sm font-medium text-gray-700 dark:text-gray-300">Geboortedatum</label>
                    <input
                      type="date"
                      id="birthDate"
                      name="birthDate"
                      onChange={handleInputChange}
                      required
                      className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </>
              )}

              <div className="flex flex-col">
                <label htmlFor="email" className="text-sm font-medium text-gray-700 dark:text-gray-300">E-mailadres</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  onChange={handleInputChange}
                  required
                  className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div className="flex flex-col">
                <label htmlFor="password" className="text-sm font-medium text-gray-700 dark:text-gray-300">Wachtwoord</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  onChange={handleInputChange}
                  required
                  className="bg-white dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded px-3 py-2 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
