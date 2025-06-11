import Footer from "../components/Footer";
import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header";
import React from "react";
import AuthPopup from "../components/AuthPopup";
import { useAuth } from "../context/AuthContext";

const routeTitles: { [key: string]: string } = {
  "/": "Fiets in Gent",
  "/history": "History",
  "/routes": "Routes",
  "/user": "Mijn Profiel",
};

const routeOrder: { [key: string]: number } = {
  "/history": 0,
  "/": 1,
  "/routes": 2,
  "/user": 3,
};

function RootLayout() {
  const location = useLocation();
  const currentTitle = routeTitles[location.pathname] || "App";
  const { showAuth, closeAuthPopup, login, register } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <Header title={currentTitle} />
      <div className="relative flex-grow overflow-hidden">
        <Outlet />
      </div>
      <Footer />
      {showAuth && (
        <AuthPopup
          onClose={closeAuthPopup}
          onLogin={login}
          onRegister={register}
        />
      )}
    </div>
  );
}

export default RootLayout;
