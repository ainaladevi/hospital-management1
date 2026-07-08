import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Navbar from '../components/layout/Navbar';

const DashboardLayout = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="content">
        <Navbar />
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
