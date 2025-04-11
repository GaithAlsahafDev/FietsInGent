import { Link } from "react-router-dom";

// Footer-component die onderaan het scherm blijft plakken.
// Bevat drie navigatielinks: History, Home en User.
function Footer() {
  return (
    // Nav-element met vaste positie onderaan, witte achtergrond en lichte schaduw
    <nav className="fixed bottom-0 left-0 w-full bg-white border-t shadow-inner flex justify-around items-center h-14">
      {/* Link naar de Historypagina */}
      <Link
        to="/history"
        className="text-sm font-semibold text-gray-700 hover:text-blue-600"
      >
        History
      </Link>
      {/* Link naar de Homepagina */}
      <Link
        to="/"
        className="text-sm font-semibold text-gray-700 hover:text-blue-600"
      >
        Home
      </Link>
      {/* Link naar de Routespagina */}
      <Link
        to="/routes"
        className="text-sm font-semibold text-gray-700 hover:text-blue-600"
      >
        Routes
      </Link>
      {/* Link naar de Userpagina */}
      <Link
        to="/user"
        className="text-sm font-semibold text-gray-700 hover:text-blue-600"
      >
        User
      </Link>
    </nav>
  );
}
export default Footer;
