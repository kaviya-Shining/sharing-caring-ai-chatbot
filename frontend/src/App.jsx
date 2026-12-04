import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './components/Auth/Login';
import Register from './components/Auth/Register';
import ProfileSetup from './components/Auth/ProfileSetup';
import RoleDashboard from './components/Dashboard/RoleDashboard';
import Feed from './components/Feed/Feed';
import PostItem from './components/PostItem/PostItem';
import Notifications from './components/Dashboard/Notifications';
import ChatBox from './components/Chat/ChatBox';
function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-background min-vh-100">
          <Navbar />
          <Routes>
            <Route path="/" element={<Navigate to="/feed" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/setup-profile" element={<ProfileSetup />} />
            <Route path="/dashboard" element={<RoleDashboard />} />
            <Route path="/feed" element={<Feed />} />
            <Route path="/post" element={<PostItem />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/chat" element={<ChatBox />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
