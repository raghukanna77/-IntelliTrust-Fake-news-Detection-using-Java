import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Zap, Lock, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Logo */}
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            className="inline-block mb-8"
          >
            <Shield className="h-24 w-24 text-blue-500 mx-auto" />
          </motion.div>

          {/* Title */}
          <h1 className="text-6xl md:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              IntelliTrust
            </span>
          </h1>

          <p className="text-2xl md:text-3xl text-gray-300 mb-4">
            AI-Powered Multi-Layer Fake News Detection
          </p>

          <p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
            Leverage advanced detection algorithms to identify misinformation, 
            analyze credibility, and protect yourself from fake news.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/register" className="btn-primary text-lg px-8 py-4">
              Get Started Free
            </Link>
            <Link to="/login" className="btn-secondary text-lg px-8 py-4">
              Sign In
            </Link>
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="grid md:grid-cols-3 gap-8 mt-24"
        >
          <FeatureCard
            icon={Zap}
            title="Real-time Analysis"
            description="Instant fake news detection with multi-layer AI algorithms"
            delay={0.6}
          />
          <FeatureCard
            icon={Lock}
            title="Secure & Private"
            description="Your data is encrypted and never shared with third parties"
            delay={0.8}
          />
          <FeatureCard
            icon={TrendingUp}
            title="Detailed Reports"
            description="Get comprehensive analysis with credibility scores and risk levels"
            delay={1.0}
          />
        </motion.div>
      </div>
    </div>
  );
};

const FeatureCard = ({ icon: Icon, title, description, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.6 }}
    className="card group hover:scale-105 transition-transform duration-300"
  >
    <div className="text-center">
      <div className="inline-flex items-center justify-center w-16 h-16 mb-4 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 group-hover:from-blue-600 group-hover:to-purple-600 transition-all">
        <Icon className="h-8 w-8 text-white" />
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-400">{description}</p>
    </div>
  </motion.div>
);

export default Landing;
