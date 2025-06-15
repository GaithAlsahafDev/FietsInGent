import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import RouteCard, { RouteItem } from "../components/RouteCard";
import RouteDetailPopup from "../components/RouteDetailPopup";
import Loading from "../components/Loading";
import { fetchUserHistory } from "../utils/UserHistory";
import { useNavigate } from "react-router-dom";


const History: React.FC = () => {
  const { isLoggedIn, logout, openAuthPopup } = useAuth();
  const [routes, setRoutes] = useState<RouteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [selectedRoute, setSelectedRoute] = useState<RouteItem | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUserHistory = async () => {
      if (!isLoggedIn) return;

      setLoading(true);
      setError("");

      const token = localStorage.getItem("jwt");
      const userId = localStorage.getItem("userId");

      if (!token || !userId) {
        setError("Je bent niet ingelogd");
        setLoading(false);
        return;
      }

      try {
        const historyData = await fetchUserHistory(userId, token);
        setRoutes(historyData);
      } catch (err: any) {
        console.error("Error fetching routes:", err);
        setError(
          err.message || "Er ging iets mis bij het ophalen van je geschiedenis."
        );
        setRoutes([]);
      } finally {
        setLoading(false);
      }
    };

    loadUserHistory();
  }, [isLoggedIn]);

  const handleShowDetails = (route: RouteItem) => {
    setSelectedRoute(route);
  };

  const handleClosePopup = () => {
    setSelectedRoute(null);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-gray-800  text-gray-900 dark:text-gray-100">
      <div className="flex justify-between items-center p-4">
        {isLoggedIn ? (
          <button
            onClick={logout}
            className="text-sm bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition"
          >
            Uitloggen
          </button>
        ) : (
          <button
            onClick={()=>navigate("/user")}
            className="text-sm bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700 transition"
          >
            Login / Registreer
          </button>
        )}
      </div>

      {!isLoggedIn ? (
        <div className="flex flex-col items-center justify-center flex-grow">
          <p className="text-gray-700 dark:text-gray-400 text-center">
            Log eerst in om je geschiedenis te bekijken.
          </p>
        </div>
      ) : loading ? (
        <Loading />
      ) : error ? (
        <div className="p-4 text-red-500">Error: {error}</div>
      ) : (
        <div className="flex flex-col gap-4 px-4 pb-8">
          {routes.map((route) => (
            <RouteCard
              key={route.routeId}
              route={route}
              onShowDetails={handleShowDetails}
            />
          ))}
        </div>
      )}

      {selectedRoute && (
        <RouteDetailPopup route={selectedRoute} onClose={handleClosePopup} />
      )}
    </div>
  );
};

export default History;
