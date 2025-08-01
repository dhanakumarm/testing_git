import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

// Import components
import LoginScreen from './components/LoginScreen';
import Dashboard from './components/Dashboard';
import DepositsScreen from './components/DepositsScreen';
import LoansScreen from './components/LoansScreen';
import LedgerScreen from './components/LedgerScreen';
import ReportsScreen from './components/ReportsScreen';
import Layout from './components/Layout';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <Router>
      <Layout onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/deposits" element={<DepositsScreen />} />
          <Route path="/loans" element={<LoansScreen />} />
          <Route path="/ledger/:type/:personId" element={<LedgerScreen />} />
          <Route path="/reports" element={<ReportsScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
