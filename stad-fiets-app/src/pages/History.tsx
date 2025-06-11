import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import RouteCard, { RouteItem } from "../components/RouteCard";
import RouteDetailPopup from "../components/RouteDetailPopup";
import Loading from "../components/Loading";
import { fetchUserHistory } from "../utils/UserHistory";
import { motion } from "framer-motion";

// Content animation variants
const contentVariants = {
  animate: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const childVariants = {
  initial: { y: -20, opacity: 0 },
  animate: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.6, -0.05, 0.01, 0.99],
    },
  },
};

const History: React.FC = () => {
  const { isLoggedIn, logout, openAuthPopup } = useAuth();
  const [routes, setRoutes] = useState<RouteItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [selectedRoute, setSelectedRoute] = useState<RouteItem | null>(null);

  useEffect(() => {
    console.log("History useEffect triggered. isLoggedIn:", isLoggedIn);
    const loadUserHistory = async () => {
      if (!isLoggedIn) {
        console.log("Not logged in, skipping history load.");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");

      const token = localStorage.getItem("jwt");
      const userId = localStorage.getItem("userId");

      console.log(
        "Attempting to fetch history. Token present:",
        !!token,
        "UserId present:",
        !!userId
      );

      if (!token || !userId) {
        setError("Je bent niet ingelogd");
        setLoading(false);
        return;
      }

      try {
        const historyData = await fetchUserHistory(userId, token);
        console.log("Fetched history data:", historyData);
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

  console.log(
    "History component render. Loading:",
    loading,
    "Error:",
    error,
    "Routes count:",
    routes.length
  );

  return (
    <motion.div
      className="min-h-screen flex flex-col items-center py-8"
      style={{
        backgroundColor: "var(--color-background)",
        color: "var(--color-text-primary)",
      }}
      initial="initial"
      animate="animate"
      variants={contentVariants}
    >
      <motion.div
        className="w-full max-w-md px-4 flex flex-col flex-grow"
        variants={childVariants}
      >
        {isLoggedIn ? (
          <motion.div
            className="flex justify-end mb-6"
            variants={childVariants}
          >
            <button
              onClick={logout}
              className="text-sm px-3 py-1 rounded transition bg-red-600 text-white hover:bg-red-700"
            >
              Uitloggen
            </button>
          </motion.div>
        ) : (
          <motion.div
            className="flex flex-col items-center justify-center flex-grow py-20 w-full"
            variants={childVariants}
          >
            <p
              className="text-center mb-4"
              style={{ color: "var(--color-text-secondary)" }}
            >
              Log eerst in om je geschiedenis te bekijken.
            </p>
            <button
              onClick={openAuthPopup}
              className="text-sm px-3 py-1 rounded transition bg-blue-600 text-white hover:bg-blue-700"
            >
              Login / Registreer
            </button>
          </motion.div>
        )}

        {loading ? (
          <motion.div
            className="flex items-center justify-center py-20 w-full"
            variants={childVariants}
          >
            <Loading />
          </motion.div>
        ) : error ? (
          <motion.div
            className="p-4 text-center"
            style={{ color: "var(--color-error-text)" }}
            variants={childVariants}
          >
            Error: {error}
          </motion.div>
        ) : (
          <motion.div
            className="flex flex-col gap-4 pb-8"
            variants={childVariants}
          >
            {routes.map((route) => (
              <RouteCard
                key={route.routeId}
                route={route}
                onShowDetails={handleShowDetails}
              />
            ))}
          </motion.div>
        )}
      </motion.div>

      {selectedRoute && (
        <RouteDetailPopup route={selectedRoute} onClose={handleClosePopup} />
      )}
    </motion.div>
  );
};

export default History;
