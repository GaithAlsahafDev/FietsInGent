import { Link, useLocation } from "react-router-dom";
import {
  IoTimeOutline,
  IoHomeOutline,
  IoMapOutline,
  IoPersonOutline,
} from "react-icons/io5";

function Footer() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav
      className="fixed bottom-0 left-0 w-full border-t shadow-inner flex justify-around items-center h-16 z-50"
      style={{
        backgroundColor: "var(--color-card-background)",
        borderColor: "var(--color-text-secondary)",
      }}
    >
      {[
        { to: "/history", label: "History", icon: <IoTimeOutline /> },
        { to: "/", label: "Home", icon: <IoHomeOutline /> },
        { to: "/routes", label: "Routes", icon: <IoMapOutline /> },
        { to: "/user", label: "User", icon: <IoPersonOutline /> },
      ].map(({ to, label, icon }) => (
        <Link
          key={to}
          to={to}
          className="flex flex-col items-center text-xs font-medium group transition-colors duration-200"
          style={{
            color: isActive(to)
              ? "var(--color-link-active)"
              : "var(--color-text-secondary)",
          }}
        >
          {/* Icoon in een cirkel met hover + active effect */}
          <div className="relative h-8 w-8 flex items-center justify-center mb-0.5">
            {/* Achtergrondcirkel voor hover ve active */}
            <div
              className="absolute inset-0 rounded-full scale-0 group-hover:scale-100 group-active:scale-100 transition-transform duration-200 ease-out"
              style={{
                backgroundColor: "var(--color-link-active)",
                opacity: 0.2,
              }}
            ></div>
            <div className="z-10 text-lg">{icon}</div>
          </div>
          {label}
        </Link>
      ))}
    </nav>
  );
}

export default Footer;
