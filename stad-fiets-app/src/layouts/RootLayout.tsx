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
    <div>
      <Header title={currentTitle} />
      <Outlet />
      <Footer />
      <AuthPopup />
    </div>
  );
}

export default RootLayout;
