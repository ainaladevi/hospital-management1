import './styles/App.css';
import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import InvoicingBillingPage from "./pages/InvoicingBillingPage";
import ReceivablesPage from "./pages/ReceivablesPage";
import FinanceReportPage from "./pages/FinanceReportPage";
import RefundsPage from "./pages/RefundsPage";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="invoicing" element={<InvoicingBillingPage />} />
          <Route path="receivables" element={<ReceivablesPage />} />
          <Route path="financial-reports" element={<FinanceReportPage />} />
          <Route path="refunds" element={<RefundsPage />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
