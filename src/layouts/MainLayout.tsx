import { Outlet, ScrollRestoration } from "react-router";
import Navbar from "../components/ui/Navbar";


export const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <ScrollRestoration />
    </>
  );
};
