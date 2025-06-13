// Props-interface voor de FilterBar component
// - filters: lijst met filteropties
// - selectedFilter: lijst van momenteel geselecteerde filters
// - onFilterClick: functie die uitgevoerd wordt als een filter aangeklikt wordt

interface FilterBarProps {
  filters: string[];
  selectedFilter: string[]; // Gewijzigd: nu is het een lijst van geselecteerde filters
  onFilterClick: (filter: string) => void;
}

function FilterBar({ filters, selectedFilter, onFilterClick }: FilterBarProps) {
  return (
    // Container voor alle filterknoppen (in meerdere rijen bij kleine schermen)
    <div className="flex flex-wrap justify-center gap-3 mb-4 px-4">
      {filters.map((filter) => (
        <button
          key={filter} // Unieke sleutel voor elke knop
          onClick={() => onFilterClick(filter)} // Roep de klikfunctie aan met de gekozen filter
          className={`
            px-4 py-2 rounded-full text-sm font-semibold 
            transition-colors duration-200 shadow
            ${
              selectedFilter.includes(filter)
                // Geselecteerde filter: blauw met witte tekst
                // Dark mode ondersteuning: behoud blauw met wit in dark
                ? 'bg-blue-500 text-white dark:bg-blue-500 dark:text-white'
                // Niet-geselecteerde filter: wit met grijs en border
                // Dark mode ondersteuning: grijze achtergrond en lichtgrijze tekst
                : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
            }
          `}
        >
          {filter} {/* Toon de naam van de filter op de knop */}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
