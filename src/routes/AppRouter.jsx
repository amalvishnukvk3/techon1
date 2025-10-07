import React from "react";
import { Routes, Route } from "react-router-dom";
import Login from "../pages/login/Login";
import Register from "../pages/register/Register";
import DashBoard from "../pages/dashBoard/DashBoard";
import AddDepartmentPage from "../pages/addDepartment/AddDepartmentPage";
import ListDepartmentPage from "../pages/listDepartment/ListDepartmentPage";
import ProtectedRoute from "./ProtectedRoute";

function AppRouter() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

    
      <Route element={<ProtectedRoute />}>
     
        <Route path="/" element={<DashBoard />}>
         
          <Route index element={<AddDepartmentPage />} />
          <Route path="add-department" element={<AddDepartmentPage />} />
          <Route path="list-department" element={<ListDepartmentPage />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default AppRouter;
