import { Project } from "../../hooks/useRouteData";

/**
 * Modal die verschijnt wanneer gebruiker dicht bij een project komt
 */

// Props voor de ProjectNearbyModal component
interface Props {
  nearbyProject: Project;                   // Het project waar de gebruiker dichtbij is
  countdown: number;                        // Aftelling in seconden voordat modal verdwijnt
  routeDetails: {                          // Route informatie voor positie bepaling
    projects: Project[];
  };
  onContinueJourney: () => void;           // Functie om door te gaan met de reis
  onViewSite: () => void;                  // Functie om project details te bekijken
}

export default function ProjectNearbyModal({
  nearbyProject,
  countdown,
  routeDetails,
  onContinueJourney,
  onViewSite,
}: Props) {
  return (
    // Donkere overlay met blur effect
    <div className="fixed inset-0 bg-black/50 dark:bg-black dark:bg-opacity-70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      {/* Modal container met animatie */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl max-w-sm w-full mx-4 overflow-hidden animate-scale-in">
        
        {/* Header met countdown timer */}
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4 text-white">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">Project Nearby!</h2>
            {/* Countdown display */}
            <div className="bg-white/20 dark:bg-gray-700/20 rounded-full px-3 py-1">
              <span className="text-sm font-mono text-gray-900 dark:text-gray-100">{countdown}s</span>
            </div>
          </div>
        </div>

        {/* Project informatie sectie */}
        <div className="p-6">
          {/* Badge met project positie in route */}
          <div className="text-center mb-4">
            <span className="inline-block bg-blue-100 dark:bg-gray-700 text-blue-800 dark:text-gray-100 text-sm font-semibold px-3 py-1 rounded-full">
              {(() => {
                // Projecten sorteren en positie bepalen
                const sortedProjects = [...routeDetails.projects].sort((a, b) => a.sequence - b.sequence);
                const projectIndex = sortedProjects.findIndex(p => p.projectId === nearbyProject.projectId);
                const position = projectIndex + 1;
                const total = sortedProjects.length;
                
                // Speciale berichten voor eerste en laatste project
                if (position === 1) return 'You have reached the first project!';
                if (position === total) return 'You have reached the last project!';
                
                // Ordinale nummers voor positie
                const ordinals = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth', 'tenth'];
                const ordinal = position <= 10 ? ordinals[position] : `${position}th`;
                
                return `You have reached the ${ordinal} project!`;
              })()}
            </span>
          </div>

          {/* Project naam */}
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3">{nearbyProject.name}</h3>
          
          {/* Project details */}
          <div className="space-y-2 mb-6">
            {/* Site type */}
            <div className="flex items-center">
              <span className="text-gray-600 dark:text-gray-300 text-sm">Site Type:</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-gray-100">{nearbyProject.siteType}</span>
            </div>
            
            {/* Toegangsprijs */}
            <div className="flex items-center">
              <span className="text-gray-600 dark:text-gray-300 text-sm">Entry Fee:</span>
              <span className="ml-2 font-medium text-gray-900 dark:text-gray-100">
                {nearbyProject.entryFee !== null ? `€${nearbyProject.entryFee}` : 'Free'}
              </span>
            </div>
          </div>

          {/* Actieknoppen */}
          <div className="flex gap-3">
            {(() => {
              // Controleren of dit het laatste project is
              const sortedProjects = [...routeDetails.projects].sort((a, b) => a.sequence - b.sequence);
              const isLastProject = nearbyProject.projectId === sortedProjects[sortedProjects.length - 1].projectId;
              
              return (
                <>
                  {/* Continue/Finish knop - verandert styling voor laatste project */}
                  <button
                    onClick={onContinueJourney}
                    className={`flex-1 px-4 py-3 rounded-xl font-medium transition-colors duration-200 ${
                      isLastProject 
                        ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg' 
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {isLastProject ? 'Finish Journey' : 'Continue Journey'}
                  </button>
                  {/* Project bekijken knop */}
                  <button
                    onClick={onViewSite}
                    className="flex-1 px-4 py-3 bg-blue-500 dark:bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-600 dark:hover:bg-blue-700 transition-colors duration-200 shadow-lg"
                  >
                    Take a Look
                  </button>
                </>
              );
            })()}
          </div>
        </div>

        {/* Voortgangsbalk voor countdown */}
        <div className="h-1 bg-gray-200 dark:bg-gray-700">
          <div 
            className="h-full bg-blue-500 dark:bg-blue-400 transition-all duration-1000 ease-linear"
            style={{ width: `${(countdown / 30) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}
