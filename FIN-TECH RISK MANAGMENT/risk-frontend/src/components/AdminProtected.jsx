import { Navigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function AdminProtectedRoute({ children }) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAdmin = () => {
      const userEmail = localStorage.getItem("email");
      const userPassword = localStorage.getItem("password");

      const ADMIN_CREDENTIALS = [
        { email: "moeed@example.com", password: "moeed123" },
        { email: "hi@gmail.com", password: "moeed" },
        { email: "hi@example.com", password: "moeed" }
      ];

      let isAuthorized = false;

      for (let i = 0; i < ADMIN_CREDENTIALS.length; i++) {
        const admin = ADMIN_CREDENTIALS[i];
        if (admin.email === userEmail && admin.password === userPassword) {
          isAuthorized = true;
          break;
        }
      }

      setIsAdmin(isAuthorized);
      setLoading(false);
    };

    checkAdmin();
  }, []);

  if (loading) {
    return <div>Checking admin status...</div>; 
  }

  if (!isAdmin) {
    return <div>Access denied. You are not an admin. first login as a admin </div>; 
  }
  return children; 
}
