import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { newsAPI, adminAPI } from '../services/api';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { TrendingUp, AlertTriangle, CheckCircle, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      if (isAdmin()) {
        const response = await adminAPI.getAnalytics();
        setAnalytics(response.data);
      } else {
        // For regular users, fetch their personal stats
        const history = await newsAPI.getHistory();
        const analyses = history.data;
        
        const fake = analyses.filter(a => a.fakeProbability > 50).length;
        const real = analyses.filter(a => a.fakeProbability <= 50).length;
        const high = analyses.filter(a => a.riskLevel === 'HIGH').length;
        const medium = analyses.filter(a => a.riskLevel === 'MEDIUM').length;
        const low = analyses.filter(a => a.riskLevel === 'LOW').length;
        
        setAnalytics({
          totalAnalyses: analyses.length,
          fakeCount: fake,
          realCount: real,
          highRiskCount: high,
          mediumRiskCount: medium,
          lowRiskCount: low
        });
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error);
    } finally {
      setLoading(false);
    }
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

  const pieData = [
    { name: 'Fake', value: analytics?.fakeCount || 0, color: '#ef4444' },
    { name: 'Real', value: analytics?.realCount || 0, color: '#10b981' }
  ];

  const barData = [
    { name: 'High', count: analytics?.highRiskCount || 0, color: '#ef4444' },
    { name: 'Medium', count: analytics?.mediumRiskCount || 0, color: '#f59e0b' },
    { name: 'Low', count: analytics?.lowRiskCount || 0, color: '#10b981' }
  ];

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
            Dashboard
          </h1>
          <p className="text-gray-400 mt-2">Overview of your news analysis</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            icon={FileText}
            label="Total Analyses"
            value={analytics?.totalAnalyses || 0}
            color="blue"
            delay={0.1}
          />
          <StatCard
            icon={AlertTriangle}
            label="Fake News"
            value={analytics?.fakeCount || 0}
            color="red"
            delay={0.2}
          />
          <StatCard
            icon={CheckCircle}
            label="Real News"
            value={analytics?.realCount || 0}
            color="green"
            delay={0.3}
          />
          <StatCard
            icon={TrendingUp}
            label="High Risk"
            value={analytics?.highRiskCount || 0}
            color="yellow"
            delay={0.4}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="card"
          >
            <h3 className="text-xl font-semibold mb-4">Fake vs Real Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="card"
          >
            <h3 className="text-xl font-semibold mb-4">Risk Level Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1e293b',
                    border: '1px solid #334155',
                    borderRadius: '8px'
                  }}
                />
                <Bar dataKey="count" radius={[8, 8, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ icon: Icon, label, value, color, delay }) => {
  const colorClasses = {
    blue: 'from-blue-500 to-blue-600',
    red: 'from-red-500 to-red-600',
    green: 'from-green-500 to-green-600',
    yellow: 'from-yellow-500 to-yellow-600'
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay }}
      className="card"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm mb-1">{label}</p>
          <p className="text-3xl font-bold">{value}</p>
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses[color]}`}>
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
