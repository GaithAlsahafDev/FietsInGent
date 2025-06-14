import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ApiRouteDetails, Project } from "./useRouteData";

/**
 * Custom hook voor het beheren van reis acties en modals
 */

export function useJourneyActions(
  routeDetails: ApiRouteDetails | null,                    // Details van de huidige route
  nearbyProject: Project | null,                          // Project waar gebruiker dichtbij is
  setNearbyProject: (project: Project | null) => void,    // Functie om nearby project te wijzigen
  setVisitedProjects: (updater: (prev: Set<number>) => Set<number>) => void // Functie om bezochte projecten bij te werken
) {
  const navigate = useNavigate();

  // State voor verschillende modals en geselecteerd project
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [showExitConfirmation, setShowExitConfirmation] = useState(false);

  // Functie voor het bekijken van een project (opent project details)
  const handleViewSite = () => {
    if (nearbyProject) {
      // Project toevoegen aan bezochte projecten in localStorage
      const visitedProjectsArray = JSON.parse(localStorage.getItem('visitedProjects') || '[]');
      if (!visitedProjectsArray.includes(nearbyProject.projectId)) {
        visitedProjectsArray.push(nearbyProject.projectId);
        localStorage.setItem('visitedProjects', JSON.stringify(visitedProjectsArray));
      }

      // UI state bijwerken
      setSelectedProject(nearbyProject);
      setVisitedProjects(prev => new Set(prev).add(nearbyProject.projectId));
      setNearbyProject(null);
    }
  };

  // Functie voor het doorgaan met de reis
  const handleContinueJourney = () => {
    if (nearbyProject) {
      const sortedProjects = [...(routeDetails?.projects || [])].sort((a, b) => a.sequence - b.sequence);
      const isLastProject = nearbyProject.projectId === sortedProjects[sortedProjects.length - 1]?.projectId;

      // Als dit het laatste project is, reis beëindigen
      if (isLastProject) {
        setNearbyProject(null);
        handleFinishJourney();
        return;
      }

      // Anders project markeren als bezocht en doorgaan
      setVisitedProjects(prev => new Set(prev).add(nearbyProject.projectId));
      setNearbyProject(null);
    }
  };

  // Functie voor het beëindigen van de reis
  const handleFinishJourney = async () => {
    const userId = localStorage.getItem('userId');
    const theme = localStorage.getItem('theme');

    // Als er geen userId is, localStorage leegmaken en naar home
    if (!userId || userId.trim() === '') {
      localStorage.clear();
      if (theme) {
        localStorage.setItem('theme', theme);
      }
      console.log('Journey finished. Local Storage cleared completely (no userId found), but theme retained.');
      navigate('/');
      return;
    }

    // Als er wel een userId is، feedback modal tonen
    setShowFeedbackModal(true);
  };


  // Functie voor het verlaten van de reis (met bevestiging)
  const handleExitJourney = () => {
    setShowExitConfirmation(true);
  };

  // Bevestiging voor het verlaten van de reis
  const confirmExitJourney = () => {
    const userIdToKeep = localStorage.getItem('userId');
    const currentUserToKeep = localStorage.getItem('currentUser');
    const jwtToKeep = localStorage.getItem('jwt');
    const themeToKeep = localStorage.getItem('theme');
    localStorage.clear();
    if (userIdToKeep) {
      localStorage.setItem('userId', userIdToKeep);
    }
    if (currentUserToKeep) {
      localStorage.setItem('currentUser', currentUserToKeep);
    }
    if (jwtToKeep) {
      localStorage.setItem('jwt', jwtToKeep);
    }
    if (themeToKeep) {
      localStorage.setItem('theme', themeToKeep);
    }
    console.log('Journey exited. Local Storage cleared except userId, currentUser, jwt, and theme.');
    navigate('/');
  };

  // Functie voor het versturen van reis data naar de API
  const submitTripData = async (feedbackText: string = '') => {
    try {
      // Alle benodigde data uit localStorage halen
      const userId = localStorage.getItem('userId');
      const routeId = localStorage.getItem('SelectedRouteId');
      const numberOfParticipants = localStorage.getItem('NumberOfParticipants');
      const visitedProjectsArray = JSON.parse(localStorage.getItem('visitedProjects') || '[]');
      const journeyDate = localStorage.getItem('journey_date');
      const journeyStartTime = localStorage.getItem('journey_start_time');

      // Controleren of alle data aanwezig is
      if (!userId || !routeId || !numberOfParticipants || !journeyDate || !journeyStartTime) {
        alert('Some required data is missing. Redirecting to home page.');
        navigate('/');
        return;
      }

      // Trip data object samenstellen
      const tripData = {
        Date: journeyDate,
        NumberOfPeople: parseInt(numberOfParticipants),
        Time: journeyStartTime,
        Feedback: feedbackText || null,
        UserId: parseInt(userId),
        RouteId: parseInt(routeId),
        VisitedLocationIds: visitedProjectsArray
      };

      console.log('Sending trip data:', tripData);

      // API call naar backend
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL}/api/CyclingTrip`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(tripData)
      });

      // Succes: localStorage opschonen en naar history pagina
      if (response.ok) {
        const userIdToKeep = localStorage.getItem('userId');
        const currentUserToKeep = localStorage.getItem('currentUser');
        const jwtToKeep = localStorage.getItem('jwt');
        const themeToKeep = localStorage.getItem('theme');
        localStorage.clear();
        if (userIdToKeep) {
          localStorage.setItem('userId', userIdToKeep);
        }
        if (currentUserToKeep) {
          localStorage.setItem('currentUser', currentUserToKeep);
        }
        if (jwtToKeep) {
          localStorage.setItem('jwt', jwtToKeep);
        }
        if (themeToKeep) {
          localStorage.setItem('theme', themeToKeep);
        }
        console.log('Trip data saved successfully. Local Storage cleared except userId, currentUser, jwt, and theme.');
        navigate('/history');
      } else {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
    } catch (error) {
      console.error('Error submitting trip data:', error);
      alert('Error saving trip data. Please try again.');
    }
  };

  // Helper functie om te controleren of geselecteerd project het laatste is
  const isLastProject = () => {
    if (!routeDetails || !selectedProject) return false;
    const sortedProjects = [...routeDetails.projects].sort((a, b) => a.sequence - b.sequence);
    const lastProject = sortedProjects[sortedProjects.length - 1];
    return selectedProject.projectId === lastProject.projectId;
  };

  // Alle functies en state teruggeven voor gebruik in component
  return {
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
  };
}
