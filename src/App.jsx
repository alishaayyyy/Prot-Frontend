import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home'; 
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CVView from './pages/CVView'; 
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './context/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="min-h-screen transition-colors duration-500 bg-white dark:bg-[#0f172a] text-slate-900 dark:text-slate-100">
          <Toaster position="bottom-right" reverseOrder={false} />
          
          <Routes>
            {/* 1. CV View Route - Navbar aur Footer ke baghair */}
            <Route path="/cv" element={<CVView />} />

            {/* 2. Baaki saare routes jo Navbar aur Footer ke saath dikhen ge */}
            <Route
              path="*"
              element={
                <>
                  <Navbar />
                  <main>
                    <Routes>
                      <Route path="/" element={<Home />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/admin/dashboard" element={<Dashboard />} />
                    </Routes>
                  </main>
                  <footer className="py-10 text-center text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
                    <p>© 2026 Alisha Amir. Built with MERN Stack.</p>
                  </footer>
                </>
              }
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;