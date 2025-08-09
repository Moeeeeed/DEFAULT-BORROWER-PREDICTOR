import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  const isLoggedIn = localStorage.getItem("login") ;
  return isLoggedIn ? children : <Navigate to="/Login" replace />;
}
