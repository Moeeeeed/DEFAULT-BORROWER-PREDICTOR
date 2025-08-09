
import { Outlet, Navigate } from "react-router-dom";

export default function PrivateLayout() {
  const token = localStorage.getItem("token");

  if (!token) {
   
    return <Navigate to="/login" />;
  }


  return <Outlet />;
}
