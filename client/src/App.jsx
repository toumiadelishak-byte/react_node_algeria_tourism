import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Sites from './pages/Sites';
import SiteDetail from './pages/SiteDetail';
import Wilayas from './pages/Wilayas';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/"         element={<Home />} />
        <Route path="/sites"    element={<Sites />} />
        <Route path="/sites/:id" element={<SiteDetail />} />
        <Route path="/wilayas"  element={<Wilayas />} />
        <Route path="/login"    element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;
