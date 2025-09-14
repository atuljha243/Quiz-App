

    import React from "react";
    import "bootstrap/dist/css/bootstrap.min.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { AppLayout } from "./components/AppLayout";
import Home from "./Pages/Home";
import QuizApp from "./Pages/QuizApp";
import Contact from "./Pages/Contact";
import Country from "./Pages/Country";
import { useState } from "react";
import "./App.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout  />,
    children: [
      { path: "/", element: <Home /> },
      { path: "about", element: <QuizApp /> },
      { path: "country", element: <Country /> },
      { path: "contact", element: <Contact /> },
    ],
  },
]);

function App() {
    const [selectedTab, setSelectedTab] = useState("Home");



  return <RouterProvider router={router} 
   />;
}

export default App;
