import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./layouts/RootLayout.tsx";
import HomePage from "./pages/HomePage.tsx";
import HistoryPage from "./pages/History.tsx";
import UserPage from "./pages/UserPage.tsx";
import NavigationPage from "./pages/NavigationPage.tsx";
import RoutesPage from "./pages/RoutesPage.tsx";

// AuthProvider import et
import { AuthProvider } from "./context/AuthContext.tsx";
import { ThemeProvider } from "./context/ThemeContext.tsx";

const browserRouter = createBrowserRouter([
  {
    path: "/navigation",
    element: <NavigationPage />,
  },
  {
    element: <RootLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/history",
        element: <HistoryPage />,
      },
      {
        path: "/user",
        element: <UserPage />,
      },
      {
        path: "/routes",
        element: <RoutesPage />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* Buraya AuthProvider ile sarmalama ekledik */}
    <AuthProvider>
      <ThemeProvider>
        <RouterProvider router={browserRouter} />
      </ThemeProvider>
    </AuthProvider>
  </StrictMode>
);
