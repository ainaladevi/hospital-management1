import HospitalData from '../components/dashboard/HospitalData';
import Nursingdashboard from '../components/dashboard/Nursingdashboard';
import TestQueue from '../components/dashboard/TestQueue';

const Dashboard = () => {
  return (
    <>
      <Nursingdashboard />
      <HospitalData />
      <TestQueue />
      
    </>
  );
};

export default Dashboard;
