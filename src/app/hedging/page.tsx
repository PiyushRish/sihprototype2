'use client';

import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { Shield, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

export default function HedgingPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'farmer';

  const hedgingStrategies = [
    { name: 'Full Hedge', coverage: '100%', risk: 'Very Low', price: 'Fixed at current' },
    { name: 'Partial Hedge', coverage: '50%', risk: 'Low', price: '50% fixed, 50% floating' },
    { name: 'Strategic Hedge', coverage: '75%', risk: 'Medium', price: 'Dynamic based on forecast' },
    { name: 'Price Floor', coverage: 'Min guarantee', risk: 'Minimal', price: 'No downside, upside capped' },
  ];

  const activeHedges = [
    { crop: 'Soybean', quantity: '300Q', hedgedAt: '₹5,450/Q', currentPrice: '₹5,420/Q', status: 'Protected', pnl: '+₹9,000' },
    { crop: 'Mustard', quantity: '200Q', hedgedAt: '₹8,400/Q', currentPrice: '₹8,550/Q', status: 'Protected', pnl: '+₹30,000' },
    { crop: 'Groundnut', quantity: '150Q', hedgedAt: '₹6,900/Q', currentPrice: '₹6,950/Q', status: 'Protected', pnl: '+₹7,500' },
  ];

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-600 to-teal-600 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Shield size={40} />
                Price Risk Hedging
              </h1>
              <p className="text-lg opacity-90">Protect your harvest from price volatility</p>
            </div>
            <div className="text-8xl opacity-20">🛡️</div>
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
                <p className="text-sm text-gray-600">Hedged Value</p>
                <p className="text-3xl font-bold text-green-600">₹4.2L</p>
              </div>
              <Shield className="text-green-500" size={40} />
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
                <p className="text-sm text-gray-600">Total Protection</p>
                <p className="text-3xl font-bold text-blue-600">92%</p>
              </div>
              <CheckCircle className="text-blue-500" size={40} />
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
                <p className="text-sm text-gray-600">Profit Protected</p>
                <p className="text-3xl font-bold text-purple-600">₹46K</p>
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
              <AlertCircle className="text-yellow-500" size={40} />
            </div>
          </motion.div>
        </div>

        {/* Hedging Strategies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-6">Available Strategies</h2>
            <div className="space-y-3">
              {hedgingStrategies.map((strategy, i) => (
                <div
                  key={i}
                  className="p-4 bg-gray-50 rounded-lg border-l-4 border-green-500 hover:bg-green-50 transition-colors cursor-pointer"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-gray-800">{strategy.name}</h3>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">
                      {strategy.coverage}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="text-gray-600">Risk Level:</span>
                      <span className="ml-2 font-semibold">{strategy.risk}</span>
                    </div>
                    <div>
                      <span className="text-gray-600">Price:</span>
                      <span className="ml-2 font-semibold">{strategy.price}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Active Hedges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-xl font-bold text-gray-800 mb-6">Active Hedges</h2>
            <div className="space-y-3">
              {activeHedges.map((hedge, i) => (
                <div
                  key={i}
                  className="p-4 bg-green-50 rounded-lg border-l-4 border-green-500"
                >
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-bold text-gray-800">{hedge.crop}</h3>
                      <p className="text-sm text-gray-600">{hedge.quantity}</p>
                    </div>
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold">
                      {hedge.status}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm mt-3">
                    <div>
                      <span className="text-gray-600">Hedged At:</span>
                      <p className="font-bold">{hedge.hedgedAt}</p>
                    </div>
                    <div>
                      <span className="text-gray-600">Current:</span>
                      <p className="font-bold">{hedge.currentPrice}</p>
                    </div>
                  </div>
                  <div className="mt-2 pt-2 border-t border-green-200">
                    <span className="text-green-600 font-bold">P&L: {hedge.pnl}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-500 to-green-500 rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Create New Hedge?</h3>
              <p className="opacity-90">Select your crop and create a forward contract in minutes</p>
            </div>
            <button className="px-6 py-3 bg-white text-green-600 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Start Hedging →
            </button>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
