import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import InfluencerProfile from './pages/InfluencerProfile';
import ComparePage from './pages/ComparePage';
import BudgetSimulation from './pages/BudgetSimulation';
import ProjectWorkflow from './pages/ProjectWorkflow';
import ContractTrust from './pages/ContractTrust';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/influencer/:id" element={<InfluencerProfile />} />
          <Route path="/compare" element={<ComparePage />} />
          <Route path="/budget" element={<BudgetSimulation />} />
          <Route path="/projects" element={<ProjectWorkflow />} />
          <Route path="/contracts" element={<ContractTrust />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;