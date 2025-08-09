import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function MainLayout() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen ">
      {}
      <nav className="w-full bg-green-600 text-white sticky top-0 z-10">
        <div className="flex flex-col md:flex-row items-center justify-between p-2 max-w-screen-xl mx-auto">
          {}
          <div className="flex w-full md:w-auto justify-between items-center">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-white flex items-center"
            >
              <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              Menu
            </button>
            
            <button 
              onClick={() => {
                const token = localStorage.getItem("token");
                if (token) {
                  localStorage.removeItem("token");
                }
                navigate("/Login");
              }}
              className="md:hidden bg-red-500 hover:bg-red-600 px-4 py-1 rounded text-white transition-colors"
            >
              {localStorage.getItem("token") ? "Logout" : "Login"}
            </button>
          </div>

          {}
          <div className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row items-center gap-2 md:gap-4 w-full md:w-auto  md:mt-0`}>
            {}
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors whitespace-nowrap text-sm md:text-base ${
                  isActive ? "text-green-200 font-bold bg-green-700" : "text-white hover:bg-green-500"
                }`
              }
            >
              Home
            </NavLink>

            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors whitespace-nowrap text-sm md:text-base ${
                  isActive ? "text-green-200 font-bold bg-green-700" : "text-white hover:bg-green-500"
                }`
              }
            >
              Dashboard
            </NavLink>

            <NavLink
              to="/addborrowers"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors whitespace-nowrap text-sm md:text-base ${
                  isActive ? "text-green-200 font-bold bg-green-700" : "text-white hover:bg-green-500"
                }`
              }
            >
              Add Borrowers
            </NavLink>

            <NavLink
              to="/uploadcvs"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors whitespace-nowrap text-sm md:text-base ${
                  isActive ? "text-green-200 font-bold bg-green-700" : "text-white hover:bg-green-500"
                }`
              }
            >
              Upload +
            </NavLink>

            <NavLink
              to="/Riskanalysis"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors whitespace-nowrap text-sm md:text-base ${
                  isActive ? "text-green-200 font-bold bg-green-700" : "text-white hover:bg-green-500"
                }`
              }
            >
              Risk Analysis
            </NavLink>

            <NavLink
              to="/Modelinsight"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors whitespace-nowrap text-sm md:text-base ${
                  isActive ? "text-green-200 font-bold bg-green-700" : "text-white hover:bg-green-500"
                }`
              }
            >
              Model Insights
            </NavLink>

            <NavLink
              to="/Borroweranalysis"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors whitespace-nowrap text-sm md:text-base ${
                  isActive ? "text-green-200 font-bold bg-green-700" : "text-white hover:bg-green-500"
                }`
              }
            >
              Borrower Analysis
            </NavLink>

            <NavLink
              to="/Admin"
              className={({ isActive }) =>
                `px-3 py-2 rounded-md transition-colors whitespace-nowrap text-sm md:text-base ${
                  isActive ? "text-green-200 font-bold bg-green-700" : "text-white hover:bg-green-500"
                }`
              }
            >
              Admin
            </NavLink>

            {}
            <button 
             onClick={() => {
  if (localStorage.getItem("login")) {
    localStorage.removeItem("login");
    navigate("/"); 
  } else {
    navigate("/Login"); 
  }
}}

              className="hidden md:block bg-red-500 hover:bg-red-600 px-4 py-2 rounded text-white transition-colors ml-auto md:ml-4"
            >
              {localStorage.getItem("login") ? "Logout" : "Login"}
            </button>
          </div>
        </div>
      </nav>

      {}
        <Outlet />
    
    </div>
  );
}