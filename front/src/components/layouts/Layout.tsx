import React from "react";
import { Outlet } from "react-router-dom";
import ProtectedNavbar from "../../features/auth/ProtectedNavbar";

const Layout: React.FC = () => {
  return (
    <>
      <ProtectedNavbar />
      <Outlet />
    </>
  );
};

export default Layout;
