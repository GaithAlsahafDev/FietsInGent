import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider, } from 'react-router-dom';
import RootLayout from './layouts/RootLayout.tsx';
import HomePage from './pages/HomePage.tsx';
import HistoryPage from './pages/History.tsx';
import User from './pages/UserPage.tsx';
import NavigationPage from './pages/NavigationPage.tsx';
import RoutesPage from './pages/RoutesPage.tsx';
//import AuthPopup from './pages/AuthPopup.tsx';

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
        element: <User></User>,
        
      },
      {
        path: "/navigation",
        element: <NavigationPage />,
      },
      {
        path: "/routes",
        element: <RoutesPage />,
      }

    ],
  }
]);



createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={browserRouter} />
  </StrictMode>,
)
