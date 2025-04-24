// src/pages/History.tsx

import React, { useState, useEffect } from "react";
import RouteCard, { RouteItem } from "../components/RouteCard";
import RouteDetailPopup from "../components/RouteDetailPopup";
import Loading from "../components/Loading";

// Geschiedenis pagina: Toont RouteCard-componenten in een lijst.
const History: React.FC = () => {
  const [routes, setRoutes] = useState<RouteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  // State om de geselecteerde route bij te houden (voor popup)
  const [selectedRoute, setSelectedRoute] = useState<RouteItem | null>(null);

  // useEffect: Simuleert een API-aanroep met fake data wanneer de component wordt geladen.
  useEffect(() => {
    const fakeData: RouteItem[] = [
      {
        id: "1",
        name: "Golden Gate Park Loop",
        distance: "9.4 mi",
        date: "2023-07-01T10:00:00Z",
        details: {
          locaties: ["Stadspoort", "Waterkant", "Centraal Park"],
          aantalPersonen: 3,
          duur: 45,
          toegankelijkheid: "Rolstoelvriendelijk",
        },
      },
      {
        id: "2",
        name: "Marin Headlands Loop",
        distance: "18.3 mi",
        date: "2023-06-20T12:00:00Z",
        // géén details hier
      },
      {
        id: "3",
        name: "Sausalito to Mill Valley",
        distance: "10.5 mi",
        date: "2023-07-05T09:00:00Z",
        details: {
          locaties: [
            "Sausalito Pier",
            "Bridge Viewpoint",
            "Mill Valley Centrum",
          ],
          aantalPersonen: 1,
          duur: 32,
          toegankelijkheid: "Niet toegankelijk voor rolstoelen",
        },
      },
    ];

    // Simuleert een vertraging (2 seconden) en zet de fake data in de state
    setTimeout(() => {
      setRoutes(fakeData);
      setLoading(false);
    }, 2000);
  }, []);

  // Om de popup met details van de geselecteerde route te sluiten
  const handleClosePopup = () => {
    setSelectedRoute(null);
  };

  // Wordt aangeroepen wanneer op de knop "Show Details" in RouteCard wordt geklikt.
  const handleShowDetails = (route: RouteItem) => {
    setSelectedRoute(route);
  };

  if (loading) {
    return <Loading />;
  }
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <div className="min-h-screen flex flex-col justify-start bg-slate-50">
      {/* Sectie waar de routes worden weergegeven */}
      <div className="flex flex-col gap-4 px-4">
        {routes.map((route) => (
          <RouteCard
            key={route.id}
            route={route}
            onShowDetails={handleShowDetails}
          />
        ))}
      </div>

      {/* Als er een geselecteerde route is, toon de details in een popup */}
      {selectedRoute && (
        <RouteDetailPopup route={selectedRoute} onClose={handleClosePopup} />
      )}
    </div>
  );
};

export default History;
