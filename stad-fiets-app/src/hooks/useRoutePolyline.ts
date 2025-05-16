// src/hooks/useRoutePolyline.ts
import { useEffect, useState } from "react";

export function useRoutePolyline() {
  const [polyline, setPolyline] = useState<string | null>(null);
  const [coordinates, setCoordinates] = useState<
    { lat: number; lng: number }[]
  >([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        // Mock API URL
        // Geretourneerde polyline en POI's
        "https://mocki.io/v1/c774ae26-79b4-4d70-8a59-b6471085dbe6"
      );
      const data = await res.json();

      // Beklenen format: { polyline: "...", pois: [{lat:..., lng:...}, ...] }
      setPolyline(data.polyline);
      setCoordinates(data.pois); // POI noktaları
    };

    fetchData();
  }, []);

  return { polyline, coordinates };
}
