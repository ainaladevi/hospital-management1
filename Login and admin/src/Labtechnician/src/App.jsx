import "./styles/App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import ResultEntryPage from "./pages/ResultEntryPage";
import SampleCollectionPage from "./pages/SampleCollectionPage";

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashboardPage />} />

          <Route path="sample-collection" element={<SampleCollectionPage />} />

          <Route path="results-entry" element={<ResultEntryPage />} />

          <Route path="test-queue" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
