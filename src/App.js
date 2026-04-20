import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { StudyProvider } from './context/StudyContext';
import { ToastContainer } from 'react-toastify';
import { LayoutDashboard, BookText, CheckSquare, RefreshCcw, Cpu } from 'lucide-react';
import 'react-toastify/dist/ReactToastify.css';

import Dashboard from './pages/Dashboard';
import Subjects from './pages/Subjects';
import Tasks from './pages/Tasks';
import AITools from './pages/AITools';
import Revision from './pages/Revision';

function App() {
  const navItems = [
    { path: '/', name: 'Dashboard', icon: <LayoutDashboard size={20}/> },
    { path: '/subjects', name: 'Subjects', icon: <BookText size={20}/> },
    { path: '/tasks', name: 'Tasks', icon: <CheckSquare size={20}/> },
    { path: '/revision', name: 'Revision', icon: <RefreshCcw size={20}/> },
    { path: '/ai-tools', name: 'AI Assistant', icon: <Cpu size={20}/> },
  ];

  return (
    <StudyProvider>
      <Router>
        <div className="flex min-h-screen bg-gray-50 text-gray-900">
          <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col fixed h-full z-10">
            <div className="p-6">
              <div className="flex items-center gap-2 text-indigo-600 font-black text-2xl tracking-tight">
                <div className="bg-indigo-600 p-1.5 rounded-lg text-white shadow-lg shadow-indigo-100">
                  <Cpu size={24} />
                </div>
                <span>StudyAI</span>
              </div>
            </div>
            
            <nav className="flex-1 px-4 space-y-1 mt-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) => 
                    `flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all font-bold ${
                      isActive 
                      ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-100' 
                      : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
                    }`
                  }
                >
                  {item.icon}
                  {item.name}
                </NavLink>
              ))}
            </nav>
          </aside>

          <main className="flex-1 md:ml-64 min-h-screen">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/subjects" element={<Subjects />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/revision" element={<Revision />} />
              <Route path="/ai-tools" element={<AITools />} />
            </Routes>
          </main>
        </div>
        <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar theme="colored" />
      </Router>
    </StudyProvider>
  );
}

export default App;