import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, LogOut, Users, PlusCircle, CheckSquare } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="bg-slate-800 text-white p-4 shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-xl font-bold flex items-center gap-2 hover:text-blue-400 transition-colors">
          <CheckSquare className="w-6 h-6" />
          <span>TeamFlow Lite</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-1 hover:text-blue-400 transition-colors">
            <LayoutDashboard className="w-4 h-4" />
            <span>Dashboard</span>
          </Link>
          {user.role === 'ADMIN' && (
            <Link to="/users" className="flex items-center gap-1 hover:text-blue-400 transition-colors">
              <Users className="w-4 h-4" />
              <span>Users</span>
            </Link>
          )}
          <div className="flex items-center gap-4 pl-4 border-l border-slate-700">
            <span className="text-sm font-medium text-slate-300">
              {user.name} ({user.role})
            </span>
            <button 
              onClick={handleLogout}
              className="p-2 hover:bg-slate-700 rounded-full transition-colors text-red-400"
              title="Logout"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Navbar />
      <main className="container mx-auto p-4 flex-grow">
        {children}
      </main>
      <footer className="bg-white border-t border-slate-200 p-4 text-center text-slate-500 text-sm">
        &copy; {new Date().getFullYear()} TeamFlow Lite - Task Management System
      </footer>
    </div>
  );
};

export default Layout;
