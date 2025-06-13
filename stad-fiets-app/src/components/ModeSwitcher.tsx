import { useState, useEffect, Fragment, JSX } from 'react';
import {
  MdDarkMode,
  MdOutlineDarkMode,
  MdLightMode,
  MdOutlineLightMode,
} from 'react-icons/md';
import { RiComputerFill, RiComputerLine } from 'react-icons/ri';
import { Menu, Transition } from '@headlessui/react';

type Theme = 'light' | 'dark' | 'system';

/**
 * Icons voor elke thema-optie:
 * - filled: wanneer de optie actief is
 * - outline: wanneer de optie niet-actief is
 */
const icons: Record<Theme, { filled: JSX.Element; outline: JSX.Element }> = {
  light: {
    filled: <MdLightMode size={24} />,
    outline: <MdOutlineLightMode size={24} />,
  },
  dark: {
    filled: <MdDarkMode size={24} />,
    outline: <MdOutlineDarkMode size={24} />,
  },
  system: {
    filled: <RiComputerFill size={24} />,
    outline: <RiComputerLine size={24} />,
  },
};

/**
 * ModeSwitcher component
 *
 * Een dropdown-menu waarmee de gebruiker kan schakelen tussen:
 * - Light mode
 * - Dark mode
 * - System mode (neem voorkeur van besturingssysteem over)
 *
 * Gedrag:
 * - Slaat keuze op in localStorage under key "theme"
 * - Voegt of verwijdert de CSS-klasse "dark" op <html> voor Tailwind dark: utilities
 * - Disptacht een custom event "themeChange" bij elke wijziging
 * - In system mode luistert het media query changes en past automatisch aan
 */
export default function ModeSwitcher() {
  // Huidige thema-keuze (light, dark of system)
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem('theme') as Theme) || 'light'
  );

  // Opgeloste modus voor UI-iconen (light of dark)
  const [resolved, setResolved] = useState<'light' | 'dark'>(() =>
    theme === 'system'
      ? window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      : theme
  );

  useEffect(() => {
    /**
     * Apply-functie:
     * - Zet of verwijdert class "dark" op document.documentElement
     * - Update de resolved state (light/dark)
     */
    const apply = (mode: 'light' | 'dark') => {
      document.documentElement.classList.toggle('dark', mode === 'dark');
      setResolved(mode);
    };

    /**
     * Persist- en broadcast-functie:
     * - Sla de gekozen theme op in localStorage
     * - Dispatcher een CustomEvent "themeChange" met detail = theme
     */
    const persistAndBroadcast = (current: Theme) => {
      localStorage.setItem('theme', current);
      window.dispatchEvent(new CustomEvent('themeChange', { detail: current }));
    };

    if (theme === 'system') {
      // System mode: luister op OS voorkeuren
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const listener = (e: MediaQueryListEvent) => apply(e.matches ? 'dark' : 'light');

      // Pas initiale voorkeur toe
      apply(mq.matches ? 'dark' : 'light');
      // Sla "system" op als keuze
      persistAndBroadcast('system');

      // Event listener voor OS-wijzigingen
      mq.addEventListener('change', listener);
      return () => mq.removeEventListener('change', listener);
    } else {
      // Light of Dark mode: direct toepassen en opslaan
      apply(theme);
      persistAndBroadcast(theme);
    }
  }, [theme]);

  return (
    <Menu as="div" className="relative">
      {/* Knop die het menu opent */}
      <Menu.Button className="flex items-center p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
        {/* Gebruik gevuld icoon als theme===resolved, anders outline */}
        {theme === resolved ? icons[theme].filled : icons[theme].outline}
      </Menu.Button>

      {/* Dropdown met thema-opties */}
      <Transition
        as={Fragment}
        enter="transition ease-out duration-100"
        enterFrom="transform opacity-0 translate-y-2"
        enterTo="transform opacity-100 translate-y-0"
        leave="transition ease-in duration-75"
        leaveFrom="transform opacity-100 translate-y-0"
        leaveTo="transform opacity-0 translate-y-2"
      >
        <Menu.Items className="absolute bottom-full mb-2 right-0 bg-white dark:bg-gray-800 border rounded-md shadow-lg overflow-hidden">
          {(['light', 'dark', 'system'] as Theme[]).map((m) => (
            <Menu.Item key={m}>
              {({ active }) => (
                <button
                  onClick={() => setTheme(m)}
                  className={`
                    flex items-center w-full px-3 py-2 space-x-2 text-left
                    ${active ? 'bg-gray-100 dark:bg-gray-700' : ''}
                  `}
                >
                  {icons[m].filled}
                  <span className="capitalize">{m}</span>
                </button>
              )}
            </Menu.Item>
          ))}
        </Menu.Items>
      </Transition>
    </Menu>
  );
}
