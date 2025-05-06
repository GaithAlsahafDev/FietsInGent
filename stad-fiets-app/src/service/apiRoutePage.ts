import { RouteData } from "../pages/RoutesPage";


const API_BASE_URL = "";

export const fetchRoutes = async (): Promise<RouteData[]> => {
  try { 
    const response = await fetch(`${API_BASE_URL}/routes`);
    if (!response.ok) {
      throw new Error('Error: Get routedata');
    }
    const data = await response.json();
    return data as RouteData[];
  } catch (error) {
    console.error('Get route error:', error);
    throw error;
  }
};