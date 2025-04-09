import Footer from "../components/Footer";
import { Outlet } from "react-router-dom";

// Layoutcomponent die wordt gebruikt voor alle pagina's.
// Bevat een <Outlet /> voor de huidige pagina-inhoud
// en een vaste Footer onderaan.
function RootLayout() {
  return (
    <div>
      <Outlet /> {/* Hier wordt de inhoud van de actieve pagina getoond */}
      <Footer />  {/* Footer die op elke pagina zichtbaar blijft */}
    </div>
  );
}

export default RootLayout;
