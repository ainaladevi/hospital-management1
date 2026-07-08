import React from 'react';
import VitalsMonitoringHead from '../components/vitals/VitalsMonitoringHead';
import RecordVitals from '../components/vitals/RecordVitals';
import RecordVitalSigns from '../components/vitals/RecordVitalSigns';

const VitalsMonitoringPage = () => {
  return (
    <>
      <VitalsMonitoringHead />
      <RecordVitals />
      <RecordVitalSigns />
    </>
  );
};

export default VitalsMonitoringPage;
