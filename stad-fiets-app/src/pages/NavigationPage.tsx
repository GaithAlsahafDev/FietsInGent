import { useEffect } from "react";

import { useRouteData } from "../hooks/useRouteData";
import { useJourneyTracking } from "../hooks/useJourneyTracking";
import { useJourneyActions } from "../hooks/useJourneyActions";
import ExitConfirmationModal from "../components/navigationComponents/ExitConfirmationModal";
import FeedbackModal from "../components/navigationComponents/FeedbackModal";
import NavigationMap from "../components/navigationComponents/NavigationMap";
import { StartNotification, WaypointNotification } from "../components/navigationComponents/NotificationComponents";
import ProjectDetailsModal from "../components/navigationComponents/ProjectDetailsModal";
import ProjectNearbyModal from "../components/navigationComponents/ProjectNearbyModal";

/**
 * Hoofdpagina voor navigatie tijdens de fietsreis
 * Combineert alle functionaliteit voor tracking, notificaties en user interactions
 */
export default function NavigationPage() {
  // Route data en gebruikerspositie ophalen
  const { routeDetails, userPosition, setUserPosition } = useRouteData();
  
  // Reis tracking functionaliteit (GPS monitoring, notificaties)
  const {
    startPointNotified,
    showStartNotification,
    nearbyProject,
    countdown,
    setVisitedProjects,
    setNearbyProject,
    showWaypointNotification,
    currentWaypointNotification
  } = useJourneyTracking(routeDetails, userPosition);

  // Reis acties en modal management
  const {
    selectedProject,
    setSelectedProject,
    showFeedbackModal,
    setShowFeedbackModal,
    showExitConfirmation,
    setShowExitConfirmation,
    handleViewSite,
    handleContinueJourney,
    handleFinishJourney,
    handleExitJourney,
    confirmExitJourney,
    submitTripData,
    isLastProject
  } = useJourneyActions(routeDetails, nearbyProject, setNearbyProject, setVisitedProjects);

  // Automatische countdown functionaliteit - sluit project modal na 30 seconden
  useEffect(() => {
    if (nearbyProject && countdown === 0) {
      handleContinueJourney();
    }
  }, [nearbyProject, countdown, handleContinueJourney]);

  // Laadscherm tonen als route data nog niet beschikbaar is
  if (!routeDetails) return <div className="text-center mt-10 text-gray-900 dark:text-gray-100">Loading route...</div>;

  return (
    <div className="h-screen relative overflow-hidden 
                  bg-white dark:bg-gray-900 
                  text-gray-900 dark:text-gray-100">
      {/* Header met route naam */}
      <div className="absolute top-0 left-0 right-0 z-40
                        bg-white/95 dark:bg-gray-800/95 backdrop-blur-md shadow-sm">
        <h1 className="text-xl font-bold py-4 text-center text-gray-900 dark:text-gray-100">
          {routeDetails.name}
        </h1>
      </div>

      {/* Hoofdkaart component */}
      <div className="absolute top-16 bottom-12 left-0 right-0">
        <NavigationMap
          waypoints={routeDetails.waypoints}
          projects={routeDetails.projects}
          userPosition={userPosition}
          setUserPosition={setUserPosition}
          onProjectMarkerClick={setSelectedProject}
          startReached={startPointNotified}
        />
      </div>

      {/* Exit Journey knop onderaan */}
      <div className="absolute bottom-0 left-0 right-0 z-40
                        bg-white/95 dark:bg-gray-800/95 backdrop-blur-md
                        border-t border-gray-200 dark:border-gray-700">
        <div className="px-3 py-1">
          <button
            onClick={handleExitJourney}
            className="w-full px-3 py-1.5 bg-red-500 dark:bg-red-600 text-white rounded-md font-medium hover:bg-red-600 dark:hover:bg-red-700 transition-colors duration-200 shadow-lg flex items-center justify-center gap-1 text-sm"
          >
            Exit Journey
          </button>
        </div>
      </div>

      {/* Modal voor project in de buurt */}
      {nearbyProject && (
        <ProjectNearbyModal
          nearbyProject={nearbyProject}
          countdown={countdown}
          routeDetails={routeDetails}
          onContinueJourney={handleContinueJourney}
          onViewSite={handleViewSite}
        />
      )}

      {/* Bevestigingsmodal voor verlaten reis */}
      {showExitConfirmation && (
        <ExitConfirmationModal
          onConfirm={confirmExitJourney}
          onCancel={() => setShowExitConfirmation(false)}
        />
      )}

      {/* Feedback modal aan einde van reis */}
      {showFeedbackModal && (
        <FeedbackModal
          onSubmit={(feedback) => {
            setShowFeedbackModal(false);
            submitTripData(feedback);
          }}
          onSkip={() => {
            setShowFeedbackModal(false);
            submitTripData('');
          }}
        />
      )}

      {/* Gedetailleerde project informatie modal */}
      {selectedProject && (
        <ProjectDetailsModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          userPosition={userPosition}
          isLastProject={isLastProject()}
          onFinishJourney={() => {
            setSelectedProject(null); // Modal eerst sluiten
            handleFinishJourney();     // Daarna reis beëindigen
          }}
        />
      )}

      {/* Notificatie componenten */}
      {/* Start notificatie wanneer reis begint */}
      {showStartNotification && <StartNotification />}
      {/* Waypoint notificatie bij bereiken van interessant punt */}
      {showWaypointNotification && currentWaypointNotification && (
        <WaypointNotification waypoint={currentWaypointNotification} />
      )}

      {/* CSS animaties voor modals en notificaties */}
      <style>{`
        @keyframes slide-down {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes scale-in {
          from { transform: scale(0.9); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-slide-down { animation: slide-down 0.5s ease-out; }
        .animate-scale-in { animation: scale-in 0.3s ease-out; }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}