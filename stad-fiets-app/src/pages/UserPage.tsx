import React from "react";
import AuthPopup from "../components/AuthPopup";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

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
  const { theme, toggleTheme } = useTheme();

  return (
    <div
      className="flex flex-col min-h-screen pb-20 items-center p-6"
      style={{
        backgroundColor: "var(--color-background)",
        color: "var(--color-text-primary)",
      }}
    >
      <div className="w-full max-w-md flex-grow flex flex-col items-center">
        <div className="flex justify-end w-full mb-6">
          <label
            htmlFor="theme-switch"
            className="flex items-center cursor-pointer"
          >
            <div className="relative">
              <input
                type="checkbox"
                id="theme-switch"
                className="sr-only"
                checked={theme === "dark"}
                onChange={toggleTheme}
              />
              <div className="block bg-gray-600 w-14 h-8 rounded-full"></div>
              <div className="dot absolute left-1 top-1 bg-white w-6 h-6 rounded-full transition transform translate-x-0"></div>
            </div>
            <div
              className="ml-3 font-medium"
              style={{ color: "var(--color-text-secondary)" }}
            >
              {theme === "light" ? "Light Mode" : "Dark Mode"}
            </div>
          </label>
        </div>

        {!isLoggedIn && (
          <div className="flex flex-col items-center justify-center flex-grow w-full">
            {showAuth && (
              <AuthPopup
                onClose={closeAuthPopup}
                onLogin={login}
                onRegister={register}
              />
            )}

            {!showAuth && (
              <>
                <p
                  className="text-center mt-4"
                  style={{ color: "var(--color-text-secondary)" }}
                >
                  Je moet eerst inloggen om je profielpagina te kunnen bekijken.
                </p>
                <button
                  onClick={openAuthPopup}
                  className="px-4 py-2 mb-4 rounded-lg transition bg-blue-600 text-white hover:bg-blue-700"
                >
                  Login / Registreer
                </button>
              </>
            )}
          </div>
        )}

        {isLoggedIn && currentUser && (
          <div
            className="p-6 rounded-xl shadow-md space-y-4"
            style={{ backgroundColor: "var(--color-card-background)" }}
          >
            <p>
              <strong style={{ color: "var(--color-text-primary)" }}>
                Voornaam:
              </strong>{" "}
              <span style={{ color: "var(--color-text-secondary)" }}>
                {currentUser.firstName}
              </span>
            </p>
            <p>
              <strong style={{ color: "var(--color-text-primary)" }}>
                Achternaam:
              </strong>{" "}
              <span style={{ color: "var(--color-text-secondary)" }}>
                {currentUser.name}
              </span>
            </p>
            <p>
              <strong style={{ color: "var(--color-text-primary)" }}>
                Email:
              </strong>{" "}
              <span style={{ color: "var(--color-text-secondary)" }}>
                {currentUser.email}
              </span>
            </p>
            <p>
              <strong style={{ color: "var(--color-text-primary)" }}>
                GSM:
              </strong>{" "}
              <span style={{ color: "var(--color-text-secondary)" }}>
                {currentUser.phone}
              </span>
            </p>
            <p>
              <strong style={{ color: "var(--color-text-primary)" }}>
                Woonplaats:
              </strong>{" "}
              <span style={{ color: "var(--color-text-secondary)" }}>
                {currentUser.residence}
              </span>
            </p>
            <p>
              <strong style={{ color: "var(--color-text-primary)" }}>
                Geboortedatum:
              </strong>{" "}
              <span style={{ color: "var(--color-text-secondary)" }}>
                {currentUser.birthDate.slice(0, -9)}
              </span>
            </p>

            <button
              onClick={logout}
              className="mt-4 py-2 px-4 rounded-lg transition bg-red-500 text-white hover:bg-red-600"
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
