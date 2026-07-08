import { createHashRouter } from "react-router-dom";
import Login from "../pages/Login.jsx";
import AdminDashboard from "../pages/AdminDashboard.jsx";
import UserManagement from "../pages/UserManagement.jsx";
import BranchManagement from "../pages/BranchManagement.jsx";
import Placeholder from "../pages/Placeholder.jsx";
import NotFound from "../pages/NotFound.jsx";
import ProtectedRoute from "../config-service/ProtectedRoute.jsx";
import DoctorApp from "../doctors/src/App";
import Receptionist from "../Receptionist/src/App";
import Surgeon from "../Surgeon/src/App";
import Nurse from "../Nurse/src/App";
import Pharma from "../Pharma/src/App";
import LabTechnician from "../Labtechnician/src/App";
import InventoryManagement from "../Inventory-management/src/App";
import Accountant from "../Accountant/src/App";

const adminPlaceholderRoutes = [
  {
    path: "/admin/analytics",
    title: "Analytics Dashboard",
    description: "This module is currently under development and will be available in an upcoming release."
  },
  {
    path: "/admin/audit",
    title: "Audit Logs",
    description: "Administrative activity tracking will be available in an upcoming release."
  },
  {
    path: "/admin/settings",
    title: "System Settings",
    description: "System configuration tools are currently under development."
  }
];

const router = createHashRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/admin",
    children: [
      {
        path: "dashboard",
        element: <AdminDashboard />,
      },
      {
        path: "/admin/users",
        element: <UserManagement />,
      },
      {
        path: "/admin/branches",
        element: <BranchManagement />,
      },
      ...adminPlaceholderRoutes.map(({ path, title, description }) => ({
        path,
        element: <Placeholder title={title} description={description} useAdminLayout />
      }))
    ],
  },
  {
    element:<ProtectedRoute 
    allowedRoles={["Doctor"]} />,
    children:[
        {
        path:"/doctor/*",
        element:<DoctorApp/>,
      },
    ],
  },
  {
    element:<ProtectedRoute 
    allowedRoles={["Receptionist"]} />,
    children:[
        {
        path:"/receptionist/*",
        element:<Receptionist/>,
      },
    ],
  },
  {
    element:<ProtectedRoute 
    allowedRoles={["Surgeon"]} />,
    children:[
        {
        path:"/surgeon/*",
        element:<Surgeon/>,
      },
    ],
  },
  {
    element:<ProtectedRoute 
    allowedRoles={["Nurse"]} />,
    children:[
        {
        path:"/nurse/*",
        element:<Nurse/>,
      },
    ],
  },
  {
    element:<ProtectedRoute 
    allowedRoles={["Pharmacist"]} />,
    children:[
        {
        path:"/pharma/*",
        element:<Pharma/>,
      },
    ],
  },
  {
    element:<ProtectedRoute 
    allowedRoles={["Lab Technician"]} />,
    children:[
        {
        path:"/labtechnician/*",
        element:<LabTechnician/>,
      },
    ],
  },
  {
    element:<ProtectedRoute 
    allowedRoles={["Inventory Manager"]} />,
    children:[
        {
        path:"/inventorymanager/*",
        element:<InventoryManagement/>,
      },
    ],
  },
  {
    element:<ProtectedRoute 
    allowedRoles={["Accountant"]} />,
    children:[
        {
        path:"/accountant/*",
        element:<Accountant/>,
      },
    ],
  },
  {
    element: <ProtectedRoute />, 
    children: [
      {
        path: "/placeholder",
        element: <Placeholder />,
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  }
]);

export default router;