import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CMSProvider } from './context/CMSContext';

// Retail Components
import RetailLayout from './components/retail/RetailLayout';
import AttractorLoop from './components/retail/AttractorLoop';
import Home from './components/retail/Home';
import ProductKSP from './components/retail/ProductKSP';
import TechSpecs from './components/retail/TechSpecs';
import MediaPlayback from './components/retail/MediaPlayback';

// CMS Components
import CMSLayout from './components/cms/CMSLayout';
import Login from './components/cms/Login';
import Dashboard from './components/cms/Dashboard';
import ContentUpload from './components/cms/ContentUpload';
import Assignment from './components/cms/Assignment';
import Scheduling from './components/cms/Scheduling';
import Reporting from './components/cms/Reporting';

const App = () => {
  return (
    <CMSProvider>
      <Router>
        <Routes>
          {/* Main Entry - Redirect to Retail Demo by default for prototype */}
          <Route path="/" element={<Navigate to="/retail/attractor" replace />} />
          
          {/* Retail App Routes */}
          <Route path="/retail" element={<RetailLayout />}>
            <Route index element={<Navigate to="/retail/attractor" replace />} />
            <Route path="attractor" element={<AttractorLoop />} />
            <Route path="home" element={<Home />} />
            <Route path="ksp" element={<ProductKSP />} />
            <Route path="specs" element={<TechSpecs />} />
            <Route path="media" element={<MediaPlayback />} />
          </Route>

          {/* CMS Admin Portal Routes */}
          <Route path="/cms/login" element={<Login />} />
          <Route path="/cms" element={<CMSLayout />}>
            <Route index element={<Navigate to="/cms/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="upload" element={<ContentUpload />} />
            <Route path="assignment" element={<Assignment />} />
            <Route path="scheduling" element={<Scheduling />} />
            <Route path="reporting" element={<Reporting />} />
          </Route>
        </Routes>
      </Router>
    </CMSProvider>
  );
};

export default App;
