import { useEffect, useState } from "react";

/**
 * Type definities voor route data en gerelateerde objecten
 */

// Project interface - representeert een stop langs de route
export interface Project {
  projectId: number;           // Unieke ID van het project
  sequence: number;            // Volgorde in de route
  name: string;                // Naam van het project
  gpsLatitude: number;         // GPS breedtegraad
  gpsLongitude: number;        // GPS lengtegraad
  description: string;         // Beschrijving van het project
  siteType: string;            // Type locatie (museum, park, etc.)
  entryFee: number | null;     // Toegangsprijs (null = gratis)
  accessibility: string;       // Toegankelijkheidsinformatie
  photoUrl: string | null;     // URL naar project foto
  adressAsString: string;      // Adres als tekst
}

// Waypoint interface - representeert een punt langs de route
export interface Waypoint {
  gpsLatitude: number;         // GPS breedtegraad
  gpsLongitude: number;        // GPS lengtegraad
  sequence: number;            // Volgorde in de route
  description: string | null;  // Optionele beschrijving van het waypoint
}

// Complete route details zoals ontvangen van de API
export interface ApiRouteDetails {
  routeId: number;            // Unieke ID van de route
  name: string;               // Naam van de route
  distance: number;           // Totale afstand in kilometers
  duration: number;           // Geschatte duur in minuten
  copyright: string;          // Copyright informatie
  description: string;        // Beschrijving van de route
  projects: Project[];        // Lijst van projecten langs de route
  waypoints: Waypoint[];      // Lijst van waypoints langs de route
}

/**
 * Custom hook voor het beheren van route data en gebruikerspositie
 */
export function useRouteData() {
  // State voor route details van de API
  const [routeDetails, setRouteDetails] = useState<ApiRouteDetails | null>(null);
  // State voor huidige GPS positie van gebruiker
  const [userPosition, setUserPosition] = useState<{ lat: number; lng: number } | null>(null);

  // Effect voor het opstarten van GPS tracking en localStorage initialisatie
  useEffect(() => {
    // GPS positie volgen en bijwerken
    navigator.geolocation.watchPosition((position) => {
      setUserPosition({
        lat: position.coords.latitude,
        lng: position.coords.longitude,
      });
    });

    // Bezochte projecten array initialiseren als deze niet bestaat
    if (!localStorage.getItem('visitedProjects')) {
      localStorage.setItem('visitedProjects', JSON.stringify([]));
    }
  }, []);

  // Effect voor het ophalen van route details van de API
  useEffect(() => {
    const routeId = localStorage.getItem("SelectedRouteId");
    if (!routeId) return;

    // API call naar backend voor route details
    fetch(`${import.meta.env.VITE_API_BASE_URL}/api/routes/${routeId}`)
      .then((res) => res.json())
      .then((data: ApiRouteDetails) => setRouteDetails(data))
      .catch(console.error);
  }, []);

  // Route data en gebruikerspositie teruggeven
  return { routeDetails, userPosition, setUserPosition };
}