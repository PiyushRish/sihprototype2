'use client';

import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { Brain, TrendingUp, AlertTriangle, Activity } from 'lucide-react';

export default function ForecastPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'farmer';

  const crops = [
    { name: 'Soybean', current: '₹5,420', forecast: '₹5,560', change: '+2.6%', color: 'bg-blue-500' },
    { name: 'Mustard', current: '₹8,400', forecast: '₹8,650', change: '+3.0%', color: 'bg-yellow-500' },
    { name: 'Groundnut', current: '₹6,800', forecast: '₹7,010', change: '+3.1%', color: 'bg-orange-500' },
    { name: 'Sesame', current: '₹12,500', forecast: '₹12,200', change: '-2.4%', color: 'bg-purple-500' },
  ];

  const factors = [
    { factor: 'Monsoon Pattern', impact: 'High', status: 'Normal', color: 'green' },
    { factor: 'Export Demand', impact: 'Medium', status: 'Increasing', color: 'blue' },
    { factor: 'Supply Chain', impact: 'Medium', status: 'Stable', color: 'green' },
    { factor: 'International Prices', impact: 'High', status: 'Volatile', color: 'yellow' },
  ];

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Brain size={40} />
                AI Price Forecasting
              </h1>
              <p className="text-lg opacity-90">
                Machine Learning Models: LSTM + Prophet + SARIMAX + Transformers
              </p>
            </div>
            <div className="text-8xl opacity-20">🤖</div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Prediction Accuracy</p>
                <p className="text-3xl font-bold text-green-600">89%</p>
              </div>
              <Activity className="text-green-500" size={40} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Models Active</p>
                <p className="text-3xl font-bold text-blue-600">4</p>
              </div>
              <Brain className="text-blue-500" size={40} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Forecast Horizon</p>
                <p className="text-3xl font-bold text-purple-600">30d</p>
              </div>
              <TrendingUp className="text-purple-500" size={40} />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Risk Score</p>
                <p className="text-3xl font-bold text-yellow-600">Low</p>
              </div>
              <AlertTriangle className="text-yellow-500" size={40} />
            </div>
          </motion.div>
        </div>

        {/* Price Forecasts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {crops.map((crop, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold text-gray-800">{crop.name}</h3>
                <div className={`${crop.color} w-12 h-12 rounded-full flex items-center justify-center text-white font-bold`}>
                  {crop.name[0]}
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Current Price</span>
                  <span className="font-bold text-gray-800">{crop.current}/Q</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Forecasted (30d)</span>
                  <span className={`font-bold ${crop.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {crop.forecast}/Q
                  </span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${parseFloat(crop.change.replace(/[+%]/g, '')) * 10}%` }}
                    className={`h-full ${crop.change.startsWith('+') ? 'bg-green-500' : 'bg-red-500'}`}
                  />
                </div>
                <p className="text-sm text-gray-500">
                  {crop.change} expected change in 30 days
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Market Factors */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <Activity className="text-purple-500" />
            Market Factors & Sentiment Analysis
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {factors.map((item, i) => (
              <div
                key={i}
                className="p-4 bg-gray-50 rounded-lg border-l-4 border-green-500"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">{item.factor}</h4>
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded">
                    {item.impact} Impact
                  </span>
                </div>
                <p className={`text-sm ${
                  item.color === 'green' ? 'text-green-600' :
                  item.color === 'yellow' ? 'text-yellow-600' :
                  'text-blue-600'
                }`}>
                  Status: {item.status}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* ML Model Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl shadow-lg p-6 text-white"
        >
          <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Brain /> Ensemble ML Models
          </h3>
          <p className="text-gray-300 mb-4">
            Our forecasting engine combines multiple machine learning models for accurate predictions:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {['LSTM', 'Prophet', 'SARIMAX', 'Transformers'].map((model, i) => (
              <div key={i} className="bg-white/10 rounded-lg p-4">
                <div className="text-2xl font-bold mb-2">{model}</div>
                <div className="text-sm text-gray-300">✓ Active</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
