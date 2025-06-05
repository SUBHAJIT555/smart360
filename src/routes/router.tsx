import { createBrowserRouter } from "react-router-dom";
import { MainLayout } from "../layouts/MainLayout";
import Home from "../pages/Home";
import AboutUs from "../pages/About";
import Services from "../pages/Services";
import Contact from "../pages/Contact";


export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "", element: <Home /> },
      {
        path: "about-us",
        element: <AboutUs />,
      },
      {
        path: "services",
        element: <Services />,
      },
      

      {
        path: "contact-us",
        element: <Contact />,
      },
      
      {
        path: "*",
        element: <Home />,
      },
    ],
  },
]);
