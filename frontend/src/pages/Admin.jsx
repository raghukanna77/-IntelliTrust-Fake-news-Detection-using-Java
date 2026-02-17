import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { adminAPI } from '../services/api';
import { Shield, Plus, Trash2, Users, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

const Admin = () => {
  const [blacklist, setBlacklist] = useState([]);
  const [users, setUsers] = useState([]);
  const [domain, setDomain] = useState('');
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [blacklistRes, usersRes] = await Promise.all([
        adminAPI.getBlacklist(),
        adminAPI.getUsers()
      ]);
      setBlacklist(blacklistRes.data);
      setUsers(usersRes.data);
    } catch (error) {
      toast.error('Failed to fetch admin data');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBlacklist = async (e) => {
    e.preventDefault();
    
    if (!domain.trim()) {
      toast.error('Please enter a domain');
      return;
    }

    try {
      await adminAPI.addBlacklist(domain, reason);
      toast.success('Domain added to blacklist');
      setDomain('');
      setReason('');
      fetchData();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add domain');
    }
  };

  const handleRemoveBlacklist = async (id) => {
    try {
      await adminAPI.removeBlacklist(id);
      toast.success('Domain removed from blacklist');
      fetchData();
    } catch (error) {
      toast.error('Failed to remove domain');
    }
  };

  const handleExportCSV = () => {
    const csvContent = [
      ['ID', 'Email', 'Name', 'Role', 'Created At'],
      ...users.map(u => [u.id, u.email, u.name, u.role, u.createdAt])
    ]
      .map(row => row.join(','))
      .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users-export.csv';
    a.click();
    
    toast.success('Users exported successfully');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Admin Panel
          </h1>
          <p className="text-gray-400 mt-2">Manage blacklisted domains and users</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Add Blacklist Domain */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="card"
          >
            <div className="flex items-center space-x-2 mb-6">
              <Shield className="h-6 w-6 text-blue-500" />
              <h2 className="text-2xl font-bold">Add Blacklisted Domain</h2>
            </div>

            <form onSubmit={handleAddBlacklist} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Domain
                </label>
                <input
                  type="text"
                  value={domain}
                  onChange={(e) => setDomain(e.target.value)}
                  className="input-field"
                  placeholder="example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Reason
                </label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="input-field resize-none"
                  rows="3"
                  placeholder="Reason for blacklisting..."
                />
              </div>

              <button type="submit" className="w-full btn-primary flex items-center justify-center space-x-2">
                <Plus className="h-5 w-5" />
                <span>Add to Blacklist</span>
              </button>
            </form>

            {/* Blacklist Table */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold mb-3">Current Blacklist</h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {blacklist.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-3 bg-white/5 rounded-lg border border-white/10"
                  >
                    <div>
                      <p className="font-semibold text-gray-200">{item.domain}</p>
                      <p className="text-sm text-gray-400">{item.reason}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveBlacklist(item.id)}
                      className="p-2 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                ))}
                {blacklist.length === 0 && (
                  <p className="text-center text-gray-500 py-4">No blacklisted domains</p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Users Management */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="card"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-2">
                <Users className="h-6 w-6 text-blue-500" />
                <h2 className="text-2xl font-bold">Users</h2>
              </div>
              <button
                onClick={handleExportCSV}
                className="btn-secondary flex items-center space-x-2"
              >
                <Download className="h-4 w-4" />
                <span>Export CSV</span>
              </button>
            </div>

            <div className="space-y-2 max-h-[600px] overflow-y-auto">
              {users.map((user) => (
                <div
                  key={user.id}
                  className="p-4 bg-white/5 rounded-lg border border-white/10"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-semibold text-gray-200">{user.name}</p>
                      <p className="text-sm text-gray-400">{user.email}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      user.role === 'ADMIN'
                        ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                        : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    }`}>
                      {user.role}
                    </span>
                  </div>
                </div>
              ))}
              {users.length === 0 && (
                <p className="text-center text-gray-500 py-4">No users found</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
