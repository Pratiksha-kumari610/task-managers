import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/api';
import Layout from '../components/Layout';
import { User, Mail, Shield, AlertCircle, RefreshCw } from 'lucide-react';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user: currentUser } = useAuth();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (err) {
      setError('Failed to load users. Only admins can access this page.');
    } finally {
      setLoading(false);
    }
  };

  if (currentUser.role !== 'ADMIN') {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="bg-red-50 text-red-600 p-8 rounded-2xl shadow-sm border border-red-100 text-center max-w-md">
            <AlertCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <h2 className="text-2xl font-bold mb-2">Access Denied</h2>
            <p className="font-medium text-red-500">You do not have administrative privileges to view this page.</p>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col gap-8 py-6">
        <header className="flex justify-between items-center">
          <div className="space-y-1">
            <h1 className="text-3xl font-extrabold text-slate-800">User Management</h1>
            <p className="text-slate-500 font-medium">Manage team members and their roles</p>
          </div>
          <button 
            onClick={fetchUsers}
            className="p-3 bg-white border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-all shadow-sm hover:shadow-md active:scale-95"
            title="Refresh Users"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </header>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl flex items-center gap-3 border border-red-100">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="font-medium">{error}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User Info</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Email Address</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                [1, 2, 3].map(i => (
                  <tr key={i} className="animate-pulse">
                    <td className="px-6 py-4"><div className="h-10 w-48 bg-slate-50 rounded-lg"></div></td>
                    <td className="px-6 py-4"><div className="h-6 w-40 bg-slate-50 rounded-lg"></div></td>
                    <td className="px-6 py-4"><div className="h-8 w-24 bg-slate-50 rounded-lg"></div></td>
                    <td className="px-6 py-4 text-right"><div className="h-10 w-24 bg-slate-50 rounded-lg ml-auto"></div></td>
                  </tr>
                ))
              ) : users.length > 0 ? (
                users.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center font-bold">
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="font-bold text-slate-800">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2 text-slate-600">
                        <Mail className="w-4 h-4 opacity-50" />
                        <span className="font-medium">{u.email}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 w-fit ${
                        u.role === 'ADMIN' 
                          ? 'bg-purple-100 text-purple-700 border-purple-200' 
                          : 'bg-blue-100 text-blue-700 border-blue-200'
                      }`}>
                        <Shield className="w-3.5 h-3.5" />
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <button 
                        className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors opacity-0 group-hover:opacity-100 px-3 py-1.5 hover:bg-indigo-50 rounded-lg"
                        onClick={() => alert('User management details coming soon!')}
                      >
                        Manage Details
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="4" className="px-6 py-20 text-center text-slate-500 font-medium">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
};

export default AdminUsers;
