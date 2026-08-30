import React from 'react';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
import Certifs from './pages/Certifs.jsx';
import PageError from './pages/ErrorPage.jsx'
import { createBrowserRouter, RouterProvider} from 'react-router-dom';
import './App.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement: <PageError />
  },
  {
    path: '/about',
    element: <About />,
  },
  {
    path: '/projects',
    element: <Projects />,
  },
  {
    path: '/certifs',
    element: <Certifs />,
  }
  
]);

function App() {

  return <RouterProvider router={router} /> 
}

export default App

