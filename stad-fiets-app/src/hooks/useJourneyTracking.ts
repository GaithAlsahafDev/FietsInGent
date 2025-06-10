import { useEffect, useState } from "react";
import { ApiRouteDetails, Project, Waypoint } from "./useRouteData";

/**
 * Custom hook voor het volgen van de gebruikersvoortgang tijdens de reis
 */

// Functie om afstand tussen twee GPS punten te berekenen (Haversine formule)
function getDistance(a: { lat: number; lng: number }, b: { latitude: number; longitude: number }): number {
  const R = 6371e3; // Radius van de aarde in meters
  const φ1 = (a.lat * Math.PI) / 180;
  const φ2 = (b.latitude * Math.PI) / 180;
  const Δφ = ((b.latitude - a.lat) * Math.PI) / 180;
  const Δλ = ((b.longitude - a.lng) * Math.PI) / 180;
  const aVal = Math.sin(Δφ / 2) ** 2 + Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(aVal), Math.sqrt(1 - aVal));
  return R * c;
}

export function useJourneyTracking(
  routeDetails: ApiRouteDetails | null,     // Details van de huidige route
  userPosition: { lat: number; lng: number } | null  // Huidige positie van de gebruiker
) {
  // State voor het bijhouden van de reis voortgang
  const [startPointNotified, setStartPointNotified] = useState(false);                    // Of startpunt notificatie is getoond
  const [showStartNotification, setShowStartNotification] = useState(false);              // Of startpunt notificatie zichtbaar is
  const [nearbyProject, setNearbyProject] = useState<Project | null>(null);               // Project waar gebruiker dichtbij is
  const [countdown, setCountdown] = useState<number>(30);                                 // Countdown timer voor project modal
  const [visitedProjects, setVisitedProjects] = useState<Set<number>>(new Set());         // Set van bezochte project IDs
  const [notifiedWaypoints, setNotifiedWaypoints] = useState<Set<number>>(new Set());     // Set van getoonde waypoint notificaties
  const [showWaypointNotification, setShowWaypointNotification] = useState(false);        // Of waypoint notificatie zichtbaar is
  const [currentWaypointNotification, setCurrentWaypointNotification] = useState<Waypoint | null>(null); // Huidige waypoint notificatie

  // Hoofdlogica voor afstand controle en notificaties
  useEffect(() => {
    if (!routeDetails || !userPosition) return;

    // Controleren of gebruiker bij startpunt is (binnen 15 meter)
    const start = routeDetails.projects[0];
    const distanceToStart = getDistance(userPosition, {
      latitude: start.gpsLatitude,
      longitude: start.gpsLongitude,
    });

    if (distanceToStart <= 15 && !startPointNotified) {
      setStartPointNotified(true);
      setShowStartNotification(true);
      setTimeout(() => setShowStartNotification(false), 4000);
      
      // Reis start tijd en datum opslaan in localStorage
      const now = new Date();
      const journeyDate = now.toLocaleDateString('en-CA');
      const journeyStartTime = now.toLocaleTimeString('en-US', { 
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      
      localStorage.setItem('journey_date', journeyDate);
      localStorage.setItem('journey_start_time', journeyStartTime);
      
      console.log('Journey started!');
      console.log('Journey Date:', journeyDate);
      console.log('Journey Start Time:', journeyStartTime);
    }

    // Controleren op projecten in de buurt (binnen 10 meter)
    for (const project of routeDetails.projects) {
      if (visitedProjects.has(project.projectId)) continue; // Skip al bezochte projecten
      
      const distanceToProject = getDistance(userPosition, {
        latitude: project.gpsLatitude,
        longitude: project.gpsLongitude,
      });

      if (distanceToProject <= 10) {
        setNearbyProject(project);
        setCountdown(30); // Reset countdown naar 30 seconden
        break;
      }
    }

    // Controleren op waypoints in de buurt (binnen 15 meter)
    for (const waypoint of routeDetails.waypoints) {
      if (notifiedWaypoints.has(waypoint.sequence)) continue; // Skip al getoonde waypoints
      
      const distanceToWaypoint = getDistance(userPosition, {
        latitude: waypoint.gpsLatitude,
        longitude: waypoint.gpsLongitude,
      });

      // Alleen tonen als waypoint een beschrijving heeft
      if (distanceToWaypoint <= 15 && waypoint.description) {
        setNotifiedWaypoints(prev => new Set(prev).add(waypoint.sequence));
        setCurrentWaypointNotification(waypoint);
        setShowWaypointNotification(true);
        // Waypoint notificatie automatisch verbergen na 5 seconden
        setTimeout(() => {
          setShowWaypointNotification(false);
          setCurrentWaypointNotification(null);
        }, 5000);
        break;
      }
    }
  }, [routeDetails, userPosition, startPointNotified, visitedProjects, notifiedWaypoints]);

  // Countdown timer voor project nearby modal
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (nearbyProject && countdown > 0) {
      timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
    }
    return () => clearTimeout(timer);
  }, [nearbyProject, countdown]);

  // Alle state en functies teruggeven voor gebruik in component
  return {
    startPointNotified,
    showStartNotification,
    nearbyProject,
    countdown,
    visitedProjects,
    setVisitedProjects,
    setNearbyProject,
    showWaypointNotification,
    currentWaypointNotification,
    setCountdown
  };
}