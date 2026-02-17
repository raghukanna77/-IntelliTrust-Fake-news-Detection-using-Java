import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { newsAPI } from '../services/api';
import { FileText, Link as LinkIcon, AlertCircle, Loader } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

const Analyze = () => {
  const [content, setContent] = useState('');
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const handleAnalyze = async () => {
    if (!content.trim()) {
      toast.error('Please enter some content to analyze');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await newsAPI.analyze(content, url);
      setResult(response.data);
      toast.success('Analysis completed!');
    } catch (error) {
      toast.error('Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level) => {
    switch (level) {
      case 'HIGH': return 'text-red-400 border-red-500/30 bg-red-500/20';
      case 'MEDIUM': return 'text-yellow-400 border-yellow-500/30 bg-yellow-500/20';
      case 'LOW': return 'text-green-400 border-green-500/30 bg-green-500/20';
      default: return 'text-gray-400 border-gray-500/30 bg-gray-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Analyze News
          </h1>
          <p className="text-gray-400 mt-2">Paste news content or provide a URL for analysis</p>
        </motion.div>

        {/* Input Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-8"
        >
          <div className="space-y-6">
            {/* URL Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <LinkIcon className="inline h-4 w-4 mr-2" />
                Source URL (Optional)
              </label>
              <input
                type="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="input-field"
                placeholder="https://example.com/article"
              />
            </div>

            {/* Content Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                <FileText className="inline h-4 w-4 mr-2" />
                News Content
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="input-field min-h-[200px] resize-none"
                placeholder="Paste or type the news content here..."
              />
            </div>

            {/* Analyze Button */}
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="w-full btn-primary flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader className="h-5 w-5 animate-spin" />
                  <span>Analyzing...</span>
                </>
              ) : (
                <>
                  <AlertCircle className="h-5 w-5" />
                  <span>Analyze Now</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Results Section */}
        {result && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card"
          >
            <h3 className="text-2xl font-bold mb-6">Analysis Results</h3>

            {/* Title */}
            <div className="mb-6">
              <h4 className="text-lg font-semibold text-gray-300">{result.title}</h4>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-sm text-gray-400 mb-1">Fake Probability</p>
                <div className="flex items-end space-x-2">
                  <p className="text-3xl font-bold">{result.fakeProbability.toFixed(1)}%</p>
                </div>
                <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-green-500 via-yellow-500 to-red-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${result.fakeProbability}%` }}
                  />
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-sm text-gray-400 mb-1">Credibility Score</p>
                <div className="flex items-end space-x-2">
                  <p className="text-3xl font-bold">{result.credibilityScore.toFixed(1)}%</p>
                </div>
                <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-red-500 via-yellow-500 to-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${result.credibilityScore}%` }}
                  />
                </div>
              </div>

              <div className="p-4 bg-white/5 rounded-xl border border-white/10">
                <p className="text-sm text-gray-400 mb-1">Risk Level</p>
                <div className="mt-2">
                  <span className={`px-4 py-2 inline-block rounded-full text-lg font-bold border ${getRiskColor(result.riskLevel)}`}>
                    {result.riskLevel}
                  </span>
                </div>
              </div>
            </div>

            {/* Reasons */}
            <div>
              <h4 className="text-lg font-semibold mb-3">Detection Reasons</h4>
              <ul className="space-y-2">
                {result.reasons.map((reason, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-2 p-3 bg-white/5 rounded-lg"
                  >
                    <AlertCircle className="h-5 w-5 text-blue-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">{reason}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Analyze;
