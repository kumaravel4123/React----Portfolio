import React, { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";


import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";
import About from "./Navbar/About.jsx";
import Skills from "./Navbar/Skills.jsx";
import Projects from "./Navbar/Projects.jsx";
import ContactSection from "./Navbar/ContactSection.jsx";


const router = createBrowserRouter([
  {
    path:'/',
    element: <App/>
  },
  {
    path:'/about',
    element: <About/>
  },
  {
    path:'/skills',
    element: <Skills/>
  },
  {
    path:'/projects',
    element: <Projects/>
  },
  {
    path:'/contact',
    element: <ContactSection/>
  }
])

ReactDOM.createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>
);
