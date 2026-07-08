import React from 'react';
import FinanceDashboard from '../components/dashboard/FinanceDashboard';
import KPI from '../components/dashboard/KPI';
import Charts from '../components/dashboard/Charts';
import RecentTransactions from '../components/dashboard/RecentTransactions';

const DashboardPage = () => {
  return (
    <>
      <FinanceDashboard />
      <KPI />
      <Charts />
      <RecentTransactions />
    </>
  );
};

export default DashboardPage;
