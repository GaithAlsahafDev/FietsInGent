import { RouteItem } from "../components/RouteCard";

// Hata tipleri için enum
export enum HistoryErrorType {
  AUTHENTICATION = "AUTHENTICATION",
  AUTHORIZATION = "AUTHORIZATION",
  NOT_FOUND = "NOT_FOUND",
  SERVER_ERROR = "SERVER_ERROR",
  NETWORK_ERROR = "NETWORK_ERROR",
  VALIDATION_ERROR = "VALIDATION_ERROR",
  UNKNOWN_ERROR = "UNKNOWN_ERROR",
}

// Özel hata sınıfı
export class HistoryError extends Error {
  constructor(
    message: string,
    public type: HistoryErrorType,
    public statusCode?: number,
    public originalError?: any
  ) {
    super(message);
    this.name = "HistoryError";
  }
}

interface HistoryResponse {
  success: boolean;
  data?: RouteItem[];
  error?: string;
}

export const fetchUserHistory = async (
  userId: string,
  token: string
): Promise<RouteItem[]> => {
  try {
    if (!token || !userId) {
      throw new Error("Je bent niet ingelogd");
    }

    const response = await fetch(
      `${import.meta.env.VITE_API_BASE_URL}/api/routes/user/${userId}/history`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    );

    if (!response.ok) {
      switch (response.status) {
        case 401:
          throw new Error("Je sessie is verlopen. Log opnieuw in.");
        case 403:
          throw new Error("Je hebt geen toegang tot deze gegevens.");
        case 404:
          throw new Error("Geen routes gevonden.");
        case 500:
          throw new Error("Server fout. Probeer het later opnieuw.");
        default:
          throw new Error("Kon niet ophalen van de routes");
      }
    }

    const data = await response.json();
    if (!data || data.length === 0) {
      throw new Error("Je hebt nog geen routes afgelegd.");
    }

    return data;
  } catch (error) {
    console.error("Error in fetchUserHistory:", error);
    throw error;
  }
};
