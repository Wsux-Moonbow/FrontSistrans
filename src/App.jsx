import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import RegisterUser from './pages/RegisterUser';
import RegisterDriver from './pages/RegisterDriver';
import DriverDashboard from './pages/DriverDashboard';
import ServiceRequest from './pages/ServiceRequest';
import History from './pages/History';
import Stats from './pages/Stats';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/register-user" element={<RegisterUser />} />
            <Route path="/register-driver" element={<RegisterDriver />} />
            <Route path="/driver-dashboard" element={<DriverDashboard />} />
            <Route path="/service-request" element={<ServiceRequest />} />
            <Route path="/history" element={<History />} />
            <Route path="/stats" element={<Stats />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
