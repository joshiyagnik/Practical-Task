import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import About from "./pages/Aboutus";
import Services from "./pages/Service";
import Footer from "./components/Footer";
import Home from "./pages/Homepage";
import AuthModal from "./components/AuthanticationModals";

export default function App() {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );
  const [showAuth, setShowAuth] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    setCurrentUser(null);
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-serif" >

        <Header
          currentUser={currentUser}
          onLogout={handleLogout}
          onLoginClick={() => {
            setAuthMode("login");
            setShowAuth(true);
          }}
          onSignupClick={() => {
            setAuthMode("signup");
            setShowAuth(true);
          }}
        />


        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/aboutpage" element={<About />} />
          <Route path="/servicespage" element={<Services />} />
          <Route
            path="/dashboard"
            element={<Dashboard currentUser={currentUser} />}
          />
          <Route path="*" element={<Home setCurrentUser={setCurrentUser} />} />
        </Routes>
        <Footer />

        {showAuth && (
          <AuthModal
            mode={authMode}
            setMode={setAuthMode}
            onClose={() => setShowAuth(false)}
            setCurrentUser={setCurrentUser}
          />
        )}
      </div>
    </Router>
  );
}
