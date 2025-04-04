// Props-interface voor de FilterBar component
// - filters: lijst met filteropties
// - selectedFilter: momenteel geselecteerde filter
// - onFilterClick: functie die uitgevoerd wordt als een filter aangeklikt wordt

interface FilterBarProps {
    filters: string[];
    selectedFilter: string;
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
                selectedFilter === filter
                  // Als de filter geselecteerd is → blauwe knop met witte tekst
                  ? 'bg-blue-500 text-white'
                  // Anders → witte knop met grijze tekst
                  : 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50'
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
  