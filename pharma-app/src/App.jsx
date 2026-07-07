import './App.css'
import AllPage from './pages/AllPage';
import DispensingPage from './pages/DispensingPage';
import ExpiringPage from './pages/ExpiringPage';
import InventoryPage from './pages/InventoryPage';
import LowStockPage from './pages/LowStockPage';
import DashboardPage from './pages/DashboardPage';
import PrescriptionsPage from './pages/PrescriptionsPage';
import AppLayout from './components/layout/AppLayout';
import './styles/main.css'
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<DashboardPage />}></Route>
            <Route path="/PrescriptionPage" element={<PrescriptionsPage />}></Route>
            <Route path="/InventoryPage" element={<InventoryPage />}></Route>
            <Route path="/DispensingPage" element={<DispensingPage />}></Route>
            <Route path="/allpage" element={<AllPage />}></Route>
            <Route path="/lowstock" element={<LowStockPage />}></Route>
            <Route path="/expiring" element={<ExpiringPage />}></Route>
          </Route>
        </Routes>
    </>
  )
}

export default App
