import { useEffect, useState } from "react";

// Type definitie voor een coördinaatpunt
export interface Coordinate {
  lat: number;
  lng: number;
}

/*
  Custom React hook om een gefietste route (polyline) op te halen tussen twee punten met Google Maps Directions API.

  Wat doet deze hook?
  - Neemt een startpunt (origin) en eindpunt (destination) als input.
  - Vraagt via Google Maps DirectionsService een fietsroute op.
  - Slaat de polyline (gecodeerde route) en een array van coördinaten op in de state.
  - Geeft deze data terug zodat je de route kunt tekenen op een kaart.

  Waarom deze aanpak?
  - Door het gebruik van een custom hook kun je deze logica hergebruiken in verschillende componenten.
  - useEffect zorgt ervoor dat de route alleen wordt opgehaald als de input verandert.
  - State (polyline, coordinates) maakt het makkelijk om de resultaten te gebruiken in je UI.
*/
export function useRoutePolyline(
  origin: Coordinate | null,
  destination: Coordinate | null
) {
  // State voor de polyline string (gecodeerde route)
  const [polyline, setPolyline] = useState<string | null>(null);
  // State voor de array van coördinaten (voor het tekenen van de route)
  const [coordinates, setCoordinates] = useState<Coordinate[]>([]);

  useEffect(() => {
    // Alleen uitvoeren als beide punten zijn opgegeven
    if (!origin || !destination) return;

    // Initialiseer de DirectionsService van Google Maps
    const directionsService = new google.maps.DirectionsService();

    // Vraag de route op tussen origin en destination, met de fiets als vervoermiddel
    directionsService.route(
      {
        origin,
        destination,
        travelMode: google.maps.TravelMode.BICYCLING,
      },
      (result, status) => {
        if (status === "OK" && result) {
          const route = result.routes[0];

          // Sla de polyline string op (voor bijvoorbeeld Google Maps Polyline component)
          setPolyline(route.overview_polyline?.toString() || "");

          // Zet de polyline om naar een array van coördinaten (voor custom rendering)
          const path = route.overview_path.map((point) => ({
            lat: point.lat(),
            lng: point.lng(),
          }));

          setCoordinates(path);
        } else {
          // Foutafhandeling als de route niet opgehaald kan worden
          console.error("Kan de fietsroute niet ophalen:", status);
        }
      }
    );
  }, [origin, destination]); // Effect opnieuw uitvoeren als origin of destination verandert

  // Geef de polyline en coördinaten terug aan de component die deze hook gebruikt
  return { polyline, coordinates };
}
