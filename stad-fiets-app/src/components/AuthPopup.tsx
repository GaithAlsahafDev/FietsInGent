import React, { useState } from 'react';

interface AuthPopupProps {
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
    leeftijd: number;
  }) => { success: boolean; message: string };
}

const AuthPopup: React.FC<AuthPopupProps> = ({ onSuccess, onCancel, onLogin, onRegister }) => {
  const [isRegistering, setIsRegistering] = useState(false);
  const [formData, setFormData] = useState({
    voornaam: '',
    achternaam: '',
    email: '',
    wachtwoord: '',
    gsm: '',
    woonplaats: '',
    leeftijd: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRegistering) {
      const result = onRegister({
        ...formData,
        leeftijd: parseInt(formData.leeftijd),
      });
      if (result.success) onSuccess();
      else alert(result.message);
    } else {
      const result = onLogin(formData.email, formData.wachtwoord);
      if (result.success) onSuccess();
      else alert(result.message);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {isRegistering ? 'Registreren' : 'Inloggen'}
          </h2>
          <button onClick={onCancel} className="text-gray-500 hover:text-red-500 text-xl">
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {isRegistering && (
            <>
              <input name="voornaam" placeholder="Voornaam" onChange={handleChange} required className="input" />
              <input name="achternaam" placeholder="Achternaam" onChange={handleChange} required className="input" />
              <input name="gsm" placeholder="GSM" onChange={handleChange} required className="input" />
              <input name="woonplaats" placeholder="Woonplaats" onChange={handleChange} required className="input" />
              <input name="leeftijd" placeholder="Leeftijd" type="number" onChange={handleChange} required className="input" />
            </>
          )}
          <input name="email" placeholder="E-mail" type="email" onChange={handleChange} required className="input" />
          <input name="wachtwoord" placeholder="Wachtwoord" type="password" onChange={handleChange} required className="input" />

          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
            {isRegistering ? 'Registreer' : 'Log in'}
          </button>
        </form>

        <div className="mt-4 text-center">
          <button
            onClick={() => setIsRegistering(!isRegistering)}
            className="text-sm text-blue-600 hover:underline"
          >
            {isRegistering ? 'Al een account? Log in' : 'Nog geen account? Registreer hier'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthPopup;
