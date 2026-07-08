import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import Sidebar from "./Hospital Website/Sidebar";
import Navbar from "./Hospital Website/Navbar";
import Dashboard from "./Hospital Website/Dashboard";
import TestQueue from "./Hospital Website/TestQueue";
import ResultEntry from "./Hospital Website/ResultEntry";
import SampleCollection from "./Hospital Website/SampleCollection";

function App() {
  return (
    <div className="App">
       <div className="app-layout">
        <Sidebar />
        <div className="content">
          <Navbar />
          <main className="page-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/sample-collection" element={<SampleCollection />} />
              <Route path="/results-entry" element={<ResultEntry />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

export default App;
