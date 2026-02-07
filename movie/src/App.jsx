import React, { useState } from 'react';
import Layout from './componnents/Layout/Layout.jsx';
import Movies from './componnents/Movies/Movies.jsx';
import Tv from './componnents/Tv/Tv.jsx';
import Error from './componnents/Erorr/Erorr.jsx';
import Details from './componnents/Details/Details.jsx';
import Login from './componnents/Login/Login.jsx';
import 'bootstrap/dist/css/bootstrap.min.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { Offline, Online } from "react-detect-offline";

export default function App() {
 

  const [searchTerm, setSearchTerm] = useState("");

  const Routing = createBrowserRouter([
    {
      path: '/',
      element: <Layout searchTerm={searchTerm} setSearchTerm={setSearchTerm} />,
      children: [
        { path: '/', element: <Movies searchTerm={searchTerm} /> },
        { path: '/movies', element: <Movies searchTerm={searchTerm} /> },
        { path: '/tv', element: <Tv searchTerm={searchTerm} /> },
        { path: 'movie/:id', element: <Details type="movie" /> },
        { path: 'tv/:id', element: <Details type="tv" /> },
         { path:'login',element:<Login/>},
        { path: '*', element: <Error /> },
      ]
    }
  ]);

  return (
    <>
      <RouterProvider router={Routing} />
      <div>
        <Online>🟢 You're online <i className="fa-solid fa-wifi"></i></Online>
        <Offline>🔴 You're offline</Offline>
      </div>
    </>
  );
}
