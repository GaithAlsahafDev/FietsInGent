import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import { useLocation } from "react-router-dom";

// Layoutcomponent die wordt gebruikt voor alle pagina's.
// Bevat een <Outlet /> voor de huidige pagina-inhoud
// en een vaste Footer onderaan.

// Dit is de RootLayout component die wordt gebruikt in de app.
const routeTitles: { [key: string]: string } = {
  "/": "Fiets in Gent",
  "/history": "History",
  "/routes": "Routes",
  "/user": "User",
};

function RootLayout() {
  const location = useLocation();
  const currentTitle = routeTitles[location.pathname] || "App";

  return (
    <div>
      <Header title={currentTitle} />
      <Outlet /> {/* Hier wordt de inhoud van de actieve pagina getoond */}
      <Footer /> {/* Footer die op elke pagina zichtbaar blijft */}
    </div>
  );
}

export default RootLayout;
