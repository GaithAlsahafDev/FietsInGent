import React, { useState, useEffect } from 'react';
import { Link, useLocation } from "react-router-dom";
import { IoTimeOutline, IoHomeOutline, IoMapOutline, IoPersonOutline } from "react-icons/io5";
import ModeSwitcher from "./ModeSwitcher";

type Theme = 'light' | 'dark' | 'system';

/**
 * Footer component met navigatieknoppen en thema-wisselaar.
 * Deze balk staat vast onderaan het scherm en toont:
 * - History, Home, Routes, User links
 * - Een knop om tussen Light/Dark/System modus te schakelen
 */
function Footer() {
  // Huidige URL-pad om actieve link te markeren
  const location = useLocation();

  // Houdt de huidige thema-keuze bij (light, dark of system)
  const [mode, setMode] = useState<Theme>(
    () => (localStorage.getItem('theme') as Theme) || 'light'
  );

  // Luister op themeChange-events om de mode direct bij te werken
  useEffect(() => {
    const handler = (e: Event) => {
      const theme = (e as CustomEvent<Theme>).detail;
      setMode(theme);
    };
    window.addEventListener('themeChange', handler as EventListener);
    return () => window.removeEventListener('themeChange', handler as EventListener);
  }, []);

  // Labels voor onder de ThemeSwitcher-knop
  const modeLabels: Record<Theme, string> = {
    light:  'Light Mode',
    dark:   'Dark Mode',
    system: 'System Mode',
  };

  // Helper om te bepalen of een pad actief is
  const isActive = (path: string) => location.pathname === path;

  // Definities van alle items in de footer
  const items = [
    { to: '/history', label: 'History', icon: <IoTimeOutline /> },
    { to: '/routes',  label: 'Routes',  icon: <IoMapOutline /> },
    { to: '/',        label: 'Home',    icon: <IoHomeOutline /> },
    { to: '/user',    label: 'User',    icon: <IoPersonOutline /> },
    // Thema-knop (geen navigatie-link, to = null)
    { to: null,       label: modeLabels[mode], icon: <ModeSwitcher /> },
  ];

  return (
    <nav
      className="
        fixed bottom-0 left-0 w-full
        bg-white dark:bg-gray-800
        border-t border-gray-200 dark:border-gray-700
        shadow-inner
        flex justify-around items-center h-16 z-50
      "
    >
      {items.map(({ to, label, icon }, idx) => {
        // Gebruik <Link> voor navigatie, <div> voor de thema-knop
        const Wrapper: any = to ? Link : 'div';

        // Kies tekstkleur op basis van actieve link of thema-item
        const colorClass = to === null
          ? 'text-gray-700 dark:text-gray-300'
          : isActive(to)
            ? 'text-blue-600'
            : 'text-gray-700 dark:text-gray-300';

        // Basis-styling voor elk item
        const baseClass = 'flex flex-col items-center text-xs font-medium transition-colors duration-200';

        return (
          <Wrapper
            key={idx}
            {...(to ? { to } : {})}
            className={`${baseClass} ${colorClass}`}
          >
            {/* Icoon in een cirkel met hover- en active-animatie */}
            <div className="relative h-8 w-8 flex items-center justify-center mb-0.5 group">
              <div
                className="
                  absolute inset-0 rounded-full
                  bg-blue-100 dark:bg-gray-600
                  scale-0 group-hover:scale-100 group-active:scale-100
                  transition-transform duration-200 ease-out
                "
              />
              <div className="z-10 text-lg">{icon}</div>
            </div>
            {/* Label onder het icoon */}
            <span className="mt-0.5">{label}</span>
          </Wrapper>
        );
      })}
    </nav>
  );
}

export default Footer;
