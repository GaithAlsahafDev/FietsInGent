import { Project } from "../../hooks/useRouteData";

/**
 * Modal voor het tonen van gedetailleerde projectinformatie
 */

// Props voor de ProjectDetailsModal component
type Props = {
  project: Project;                                          // Het project dat wordt weergegeven
  onClose: () => void;                                       // Functie om modal te sluiten
  userPosition?: { lat: number; lng: number } | null;       // Huidige positie van de gebruiker
  isLastProject?: boolean;                                   // Of dit het laatste project is
  onFinishJourney?: () => void;                             // Functie om reis te beëindigen
};

// Functie om afstand te berekenen tussen twee punten in meters
function getDistanceInMeters(
  pos1: { lat: number; lng: number }, 
  pos2: { gpsLatitude: number; gpsLongitude: number }
): number {
  const R = 6371e3; // Radius van de aarde in meters
  const φ1 = (pos1.lat * Math.PI) / 180;
  const φ2 = (pos2.gpsLatitude * Math.PI) / 180;
  const Δφ = ((pos2.gpsLatitude - pos1.lat) * Math.PI) / 180;
  const Δλ = ((pos2.gpsLongitude - pos1.lng) * Math.PI) / 180;

  const a = Math.sin(Δφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return R * c;
}

const ProjectDetailsModal = ({
  project,
  onClose,
  userPosition,
  isLastProject = false,
  onFinishJourney
}: Props) => {
  // Bepaal of de gebruiker binnen 10 meter van het laatste project is
  const isNearLastProject =
    isLastProject && userPosition
      ? getDistanceInMeters(userPosition, project) <= 10
      : false;

  // Debug informatie voor ontwikkeling
  console.log("ProjectDetailsModal Debug:", {
    projectId: project.projectId,
    isLastProject,
    userPosition,
    distance: userPosition
      ? getDistanceInMeters(userPosition, project)
      : "N/A",
    isNearLastProject,
  });

  return (
    // Donkere overlay over de hele pagina (ondersteuning dark mode toegevoegd)
    <div className="fixed inset-0 bg-black bg-opacity-50 dark:bg-black dark:bg-opacity-70 flex justify-center items-center z-50">
      {/* Modal container met scrollbare inhoud en dark-mode achtergrond */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg w-11/12 max-w-3xl max-h-[90vh] overflow-y-auto shadow-xl">
        {/* Project titel met kleur wisseling bij dark mode */}
        <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-gray-100">
          {project.name}
        </h2>

        {/* Felicitatie bericht voor laatste project */}
        {isLastProject && isNearLastProject && (
          <div className="bg-gradient-to-r from-green-50 to-green-100 dark:from-gray-700 dark:to-gray-800 border border-green-200 dark:border-green-700 rounded-xl p-4 mb-6">
            <div className="flex items-center">
              <span className="text-2xl mr-3">🎉</span>
              <div>
                <h3 className="text-lg font-bold text-green-800 dark:text-green-200">
                  Congratulations!
                </h3>
                <p className="text-green-700 dark:text-green-300">
                  You have reached the final destination and can finish your
                  journey!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Project afbeelding (optioneel) */}
        {project.photoUrl && (
          <img
            src={project.photoUrl}
            alt={project.name}
            className="w-full h-64 object-cover rounded-lg mb-4"
          />
        )}

        {/* Beschrijving met kleur ondersteunend voor dark mode */}
        <p className="text-gray-900 dark:text-gray-100">
          <span className="font-semibold">Description:</span>{" "}
          {project.description}
        </p>
        <p className="text-gray-900 dark:text-gray-100">
          <span className="font-semibold">Site Type:</span>{" "}
          {project.siteType}
        </p>
        <p className="text-gray-900 dark:text-gray-100">
          <span className="font-semibold">Entry Fee:</span>{" "}
          {project.entryFee !== null ? `€${project.entryFee}` : "Free"}
        </p>
        <p className="text-gray-900 dark:text-gray-100">
          <span className="font-semibold">Accessibility:</span>{" "}
          {project.accessibility}
        </p>
        <p className="text-gray-900 dark:text-gray-100">
          <span className="font-semibold">Coordinates:</span>{" "}
          {project.gpsLatitude}, {project.gpsLongitude}
        </p>
        <p className="text-gray-900 dark:text-gray-100">
          <span className="font-semibold">Address:</span>{" "}
          {project.adressAsString}
        </p>

        {/* Actieknoppen met dark-mode styling */}
        <div className="mt-6 flex justify-center">
          {isLastProject && isNearLastProject && onFinishJourney ? (
            // Finish-knop voor laatste project
            <button
              onClick={onFinishJourney}
              className="px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 dark:from-green-600 dark:to-green-700 text-white rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg font-semibold text-lg"
            >
              Finish Journey
            </button>
          ) : (
            // Standaard sluitknop voor overige projecten
            <button
              onClick={onClose}
              className="px-6 py-3 bg-blue-600 dark:bg-blue-700 text-white rounded-xl hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors font-medium"
            >
              Close
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailsModal;