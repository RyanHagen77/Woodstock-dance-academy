import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { Users, Calendar, Clock, Star, ChevronRight, Menu, X, Plus, Trash2, Edit2, Save, LogOut, Instagram, Facebook } from 'lucide-react';

// Import components
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import BalletProgramPage from './pages/BalletProgramPage';
import ClassInfoPage from './pages/ClassInfoPage';
import InstructorsPage from './pages/InstructorsPage';
import ContactPage from './pages/ContactPage';
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';

// Data context
import { DataProvider } from './context/DataContext';

function App() {
  return (
    <DataProvider>
      <div className="min-h-screen bg-white">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/ballet-program" element={<BalletProgramPage />} />
          <Route path="/class-info" element={<ClassInfoPage />} />
          <Route path="/instructors" element={<InstructorsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
        <Footer />
      </div>
    </DataProvider>
  );
}

export default App;
