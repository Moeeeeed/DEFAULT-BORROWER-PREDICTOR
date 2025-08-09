import { dashboardLoader } from "./loaders/dashboardloader";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainLayout from "./outlets/MainLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddBorrower from "./pages/Addborrowers";
import UploadCSV from "./pages/uploadcvs";
import RiskAnalysis from "./pages/RiskAnalysis";
import ModelInsight from "./pages/Modelinsight";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import Borroweranalysis from "./pages/Borroweranalysis";
import Createaccount from "./pages/createaccount";
import ProtectedRoute from "./components/Protectedroutes";
import { Riskanalysisloader } from "./loaders/Riskanalysisloader";
import AdminProtectedRoute from "./components/AdminProtected";
import BorrowerSearch  from "./pages/Borroweranalysis";


const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "", element: <Home /> },
      {
        path: "dashboard",
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
        loader: dashboardLoader, 
      },
      {
        path: "addborrowers",
        element: (
          <ProtectedRoute>
            <AddBorrower />
          </ProtectedRoute>
        ),
        },
      {
        path: "uploadcvs",
        element: (
          <ProtectedRoute>
            <UploadCSV />
          </ProtectedRoute>
        ),
      },
      {
        path: "riskanalysis",
        element: (
          <ProtectedRoute>
            <RiskAnalysis />
          </ProtectedRoute>
        ),
        loader:Riskanalysisloader,
      },
      {
        path: "Modelinsight",
        element: (
          <ProtectedRoute>
            <ModelInsight />
          </ProtectedRoute>
        ),
      },
      {
        path: "Borroweranalysis",
        element: (
          <ProtectedRoute>
            <BorrowerSearch/>
          </ProtectedRoute>
        ),
      },
      {path: "Admin",
  element: (
    <ProtectedRoute>
      <AdminProtectedRoute>
        <Admin />
      </AdminProtectedRoute>
    </ProtectedRoute>
  ),
      },
      { path: "login", element: <Login /> },
      { path: "createaccount", element: <Createaccount /> },
    ],
  },
]);


export default function App() {
  return <RouterProvider router={router} />;
}
