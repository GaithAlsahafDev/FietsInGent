import React, { createContext, useContext, useEffect, useState } from "react";

interface User {
  voornaam: string;
  achternaam: string;
  email: string;
  wachtwoord: string;
  gsm: string;
  woonplaats: string;
  geboortedatum: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  currentUser: User | null;
  login: (
    email: string,
    wachtwoord: string
  ) => { success: boolean; message?: string };
  logout: () => void;
  register: (newUser: User) => { success: boolean; message?: string };
  showAuth: boolean;
  popupManuallyClosed: boolean;
  openAuthPopup: () => void;
  closeAuthPopup: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [userDB, setUserDB] = useState<User[]>([
    {
      voornaam: "Pieter",
      achternaam: "Peeters",
      email: "pieter@gmail.com",
      wachtwoord: "Wachtwoord123",
      gsm: "0479123456",
      woonplaats: "Gent",
      geboortedatum: "1990-06-15",
    },
  ]);

  const [showAuth, setShowAuth] = useState(false);
  const [popupManuallyClosed, setPopupManuallyClosed] = useState(false);

  const openAuthPopup = () => {
    setPopupManuallyClosed(false);
    setShowAuth(true);
  };

  const closeAuthPopup = () => {
    setPopupManuallyClosed(true);
    setShowAuth(false);
  };

  useEffect(() => {
    const opgeslagenGebruiker = localStorage.getItem("currentUser");
    if (opgeslagenGebruiker) {
      setCurrentUser(JSON.parse(opgeslagenGebruiker));
      setIsLoggedIn(true);
    }
  }, []);

  const login = (email: string, wachtwoord: string) => {
    const user = userDB.find(
      (u) => u.email === email && u.wachtwoord === wachtwoord
    );
    if (user) {
      setCurrentUser(user);
      setIsLoggedIn(true);
      localStorage.setItem("currentUser", JSON.stringify(user));
      setShowAuth(false);
      setPopupManuallyClosed(false);
      return { success: true };
    }
    return { success: false, message: "Ongeldige inloggegevens" };
  };

  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  };

  const register = (newUser: User) => {
    const bestaatAl = userDB.some((u) => u.email === newUser.email);
    if (bestaatAl) {
      return { success: false, message: "E-mailadres al in gebruik" };
    }
    setUserDB((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
    setIsLoggedIn(true);
    localStorage.setItem("currentUser", JSON.stringify(newUser));
    setShowAuth(false);
    setPopupManuallyClosed(false);
    return { success: true };
  };

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        currentUser,
        login,
        logout,
        register,
        showAuth,
        openAuthPopup,
        closeAuthPopup,
        popupManuallyClosed,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth moet binnen AuthProvider gebruikt worden");
  }
  return context;
};
