import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom'; // <-- ইমপোর্ট
import './index.css';
import App from './App.jsx';
import Contract from './Pages/Contract.jsx';
import About from './Pages/About.jsx';
import Home from './Pages/Home.jsx';
import RootLayout from './Layout/RootLayout.jsx';
import PlantsDetailes from './Pages/PlantsDetailes.jsx';

const router = createBrowserRouter([

  {
    path: "/",
    Component: RootLayout,
    children: [
      {
     
        index: true,
       
        element: <Home></Home>,
        loader:()=>{
          return fetch('https://openapi.programming-hero.com/api/plants')
        }
        
      },
      {
     
        
        path:"/home",
        element:<Home></Home>
      },
        {
    path: "/contract",
    element: <Contract />,
  },
  {
    path: "/about",
 
    Component:About
  },
  {
    path: "/plant-details/:id",
 
    Component:PlantsDetailes,
  },
    ]

  },


]);

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <RouterProvider router={router} />
  </StrictMode>
);
