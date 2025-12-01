import React from 'react';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Projects from './pages/Projects.jsx';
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
  }
]);

function App() {

  return <RouterProvider router={router} /> 
}

export default App

