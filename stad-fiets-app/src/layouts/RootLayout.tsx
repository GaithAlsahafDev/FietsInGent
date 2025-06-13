import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import { useLocation } from "react-router-dom";
import AuthPopup from "../components/AuthPopup";

const routeTitles: { [key: string]: string } = {
  "/": "Fiets in Gent",
  "/history": "History",
  "/routes": "Routes",
  "/user": "Mijn Profiel",
};

function RootLayout() {
  const location = useLocation();
  const currentTitle = routeTitles[location.pathname] || "App";

  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900 dark:bg-gray-900 dark:text-gray-100">
      <Header title={currentTitle} />
      <main className="flex-1 p-4">
        <Outlet />
      </main>
      <Footer />
      <AuthPopup />
    </div>
  );
}

export default RootLayout;
