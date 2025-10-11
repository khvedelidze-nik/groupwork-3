import React from "react";
import { Route, Routes } from "react-router-dom";
import HomePage from "../features/homePage/HomePage";
import Layout from "../components/layouts/Layout";
import LogInPage from "../features/auth/pages/LogInPage";
import SignUpPage from "../features/auth/pages/SignUpPage";
import AdminDashboard from "../features/role/admin/dashboard/AdminDashboard";

const AppRouter: React.FC = () => {
  return (
    <Routes>
      <Route path="login" element={<LogInPage />}></Route>
      <Route path="signup" element={<SignUpPage />}></Route>
      <Route
        path="/"
        element={<Layout />}
        children={[
          <Route index element={<HomePage />}></Route>,
          <Route path="couriers"></Route>,
          <Route path="users"></Route>,
          <Route path="orders"></Route>,
          <Route path="admin/dashboard/" element={<AdminDashboard />}></Route>,
        ]}
      ></Route>
    </Routes>
  );
};

export default AppRouter;
