// hooks/useUserAuth.ts
import { useState } from 'react';

export interface UserData {
  voornaam: string;
  achternaam: string;
  email: string;
  wachtwoord: string;
  gsm: string;
  woonplaats: string;
  leeftijd: number;
}

export const useUserAuth = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [currentUser, setCurrentUser] = useState<UserData | null>(null);

  const register = (newUser: UserData): { success: boolean; message: string } => {
    const userExists = users.some((user) => user.email === newUser.email);
    if (userExists) {
      return { success: false, message: 'E-mailadres is al in gebruik.' };
    }
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return { success: true, message: 'Registratie geslaagd.' };
  };

  const login = (email: string, wachtwoord: string): { success: boolean; message: string } => {
    const user = users.find((user) => user.email === email && user.wachtwoord === wachtwoord);
    if (!user) {
      return { success: false, message: 'Onjuiste e-mail of wachtwoord.' };
    }
    setCurrentUser(user);
    return { success: true, message: 'Login geslaagd.' };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  return {
    users,
    currentUser,
    isLoggedIn: !!currentUser,
    register,
    login,
    logout,
  };
};
