
import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

interface User {
  firstName: string;
  name: string;
  email: string;
  password: string;
  phone: string;
  residence: string;
  birthDate: string;
}

interface AuthContextType {
  isLoggedIn: boolean;
  currentUser: User | null;
  login: (email: string, wachtwoord: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
  register: (newUser: User) => Promise<{ success: boolean; message?: string }>;
  refreshUser: () => void;
  showAuth: boolean;
  popupManuallyClosed: boolean;
  openAuthPopup: () => void;
  closeAuthPopup: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [showAuth, setShowAuth] = useState(false);
  const [popupManuallyClosed, setPopupManuallyClosed] = useState(false);

  const backendUrl = `${import.meta.env.VITE_API_BASE_URL}/api/users`;

  const openAuthPopup = () => {
    setPopupManuallyClosed(false);
    setShowAuth(true);
  };

  const closeAuthPopup = () => {
    setPopupManuallyClosed(true);
    setShowAuth(false);
  };

  const fetchUserData = async (token: string, userId: string) => {
    try {
      const response = await axios.get(`${backendUrl}/${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      const userData = response.data;
      setCurrentUser(userData);
      localStorage.setItem("currentUser", JSON.stringify(userData));
      setIsLoggedIn(true);
    } catch (error) {
      console.error("Fout bij ophalen user data:", error);
      logout();
    }
  };

  const login = async (email: string, wachtwoord: string) => {
  try {
    const response = await axios.post(
      `${backendUrl}/login`,
      { email, password: wachtwoord },
      {
        headers: {
          "Content-Type": "application/json",
           body: JSON.stringify({ email, password: wachtwoord }),
        },
        
      }
    );

    const { token, user } = response.data;

    localStorage.setItem("jwt", token);
    localStorage.setItem("userId", user.id);

    await fetchUserData(token, user.id);

    setShowAuth(false);
    setPopupManuallyClosed(false);

    return { success: true };
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || "Login mislukt",
    };
  }
};


  const register = async (newUser: User) => {
  try {
    const response = await axios.post(
      `${backendUrl}`,
      newUser,
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const { token, userId } = response.data;

    localStorage.setItem("jwt", token);
    localStorage.setItem("userId", userId);

    await fetchUserData(token, userId);

    setShowAuth(false);
    setPopupManuallyClosed(false);

    return { success: true };
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || "Registratie mislukt",
    };
  }
};


  const logout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem("jwt");
    localStorage.removeItem("currentUser");
    localStorage.removeItem("userId");
  };

  const refreshUser = () => {
    const token = localStorage.getItem("jwt");
    const userId = localStorage.getItem("userId");
    if (token && userId) {
      fetchUserData(token, userId);
    }
  };

  useEffect(() => {
    refreshUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        isLoggedIn,
        currentUser,
        login,
        logout,
        register,
        refreshUser,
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
  if (!context) throw new Error("useAuth moet binnen AuthProvider gebruikt worden");
  return context;
};
