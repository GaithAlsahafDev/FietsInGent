import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import RootLayout from "./layouts/RootLayout.tsx";
import HomePage from "./pages/HomePage.tsx";
import HistoryPage from "./pages/History.tsx";
import User from "./pages/User.tsx";
import NavigationPage from "./pages/NavigationPage.tsx";
import RoutesPage from "./pages/RoutesPage.tsx";

const browserRouter = createBrowserRouter([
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
        element: <User />,
      },
      {
        path: "/navigation",
        element: <NavigationPage />,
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
    <RouterProvider router={browserRouter} />
  </StrictMode>
);
