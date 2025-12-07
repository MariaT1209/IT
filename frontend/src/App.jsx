import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute'; 

import Landing from './pages/Landing'; 
import Login from './pages/Login';
import Register from './pages/Register';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import AddGrill from './pages/AddGrill';
import Grills from './pages/Grills';

import './index.css';

function App() {
  return (
    <AuthProvider>
      <div className="app-container">

        <Navbar />

        <div className="page-content">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/forgot-password" element={<ForgotPassword />} />
            <Route path="/grills" element={<Grills />} />

            <Route 
              path="/profile" 
              element={
                <ProtectedRoute>
                  <Profile />
                </ProtectedRoute>
              } 
            />

            <Route 
              path="/add-grill" 
              element={
                <ProtectedRoute>
                  <AddGrill />
                </ProtectedRoute>
              } 
            />
            
          </Routes>
        </div>

        <Footer />
        
      </div>
    </AuthProvider>
  );
}

export default App;