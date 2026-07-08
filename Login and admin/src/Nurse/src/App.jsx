import { useState } from "react";
import "./styles/Styling.css";
import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import BedManagementPage from "./pages/BedManagementPage";
import PatientCarePage from "./pages/PatientCarePage";
import VitalsMonitoringPage from "./pages/VitalsMonitoringPage";
import TasksPage from "./pages/TasksPage";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <Routes>
          <Route path="/" element={<DashboardLayout />}>
            <Route index element={<DashboardPage />} />
            <Route path="BedManagement" element={<BedManagementPage />} />
            <Route path="Patientcarepage" element={<PatientCarePage />} />
            <Route path="VitalsMonitoring" element={<VitalsMonitoringPage />} />
            <Route path="TasksPage" element={<TasksPage />} />
          </Route>
        </Routes>
      </div>
    </>
  );
}

export default App;
