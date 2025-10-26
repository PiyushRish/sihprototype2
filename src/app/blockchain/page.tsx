'use client';

import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { Shield, Link2, CheckCircle, Activity } from 'lucide-react';

export default function BlockchainPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'farmer';

  const blocks = Array.from({ length: 8 }, (_, i) => ({
    id: 12338 + i,
    hash: `0x${Math.random().toString(16).substring(2, 18)}...`,
    transactions: Math.floor(Math.random() * 5) + 1,
    timestamp: new Date(Date.now() - i * 10 * 60 * 1000).toISOString(),
  }));

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <Shield size={48} />
            <div>
              <h1 className="text-4xl font-bold">Blockchain Ledger</h1>
              <p className="text-lg opacity-90">Immutable contract registry</p>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <Activity className="mx-auto mb-3 text-green-500" size={32} />
            <p className="text-3xl font-bold text-gray-800">{blocks.length}</p>
            <p className="text-sm text-gray-600">Blocks</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <Link2 className="mx-auto mb-3 text-blue-500" size={32} />
            <p className="text-3xl font-bold text-gray-800">1,234</p>
            <p className="text-sm text-gray-600">Transactions</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <CheckCircle className="mx-auto mb-3 text-purple-500" size={32} />
            <p className="text-3xl font-bold text-gray-800">98.5%</p>
            <p className="text-sm text-gray-600">Uptime</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl shadow-lg p-6 text-center"
          >
            <Shield className="mx-auto mb-3 text-red-500" size={32} />
            <p className="text-3xl font-bold text-gray-800">100%</p>
            <p className="text-sm text-gray-600">Secure</p>
          </motion.div>
        </div>

        {/* Blockchain Visualization */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Link2 className="text-blue-500" />
            Chain Blocks
          </h2>
          
          <div className="space-y-4">
            {blocks.map((block, i) => (
              <motion.div
                key={block.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative flex items-center gap-4 p-4 bg-gradient-to-r from-gray-50 to-white rounded-xl border-2 border-gray-200 hover:border-green-400 transition-all"
              >
                {/* Chain Links */}
                {i < blocks.length - 1 && (
                  <div className="absolute left-8 top-full w-0.5 h-4 bg-gray-300" />
                )}
                
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                  #
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-bold">Block #{block.id}</h3>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">
                      Verified
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="font-mono">{block.hash}</span>
                    <span className="flex items-center gap-1">
                      <Activity size={14} />
                      {block.transactions} txs
                    </span>
                  </div>
                </div>
                
                <div className="text-right text-sm">
                  <p className="font-semibold text-gray-800">
                    {new Date(block.timestamp).toLocaleTimeString()}
                  </p>
                  <p className="text-gray-500">
                    {new Date(block.timestamp).toLocaleDateString()}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Smart Contract Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl shadow-lg p-8 text-white"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <Shield size={40} />
              <h2 className="text-3xl font-bold">Smart Contract Status</h2>
            </div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm opacity-80">Active Contracts</p>
              <p className="text-3xl font-bold">45</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm opacity-80">Auto-Settled</p>
              <p className="text-3xl font-bold">38</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm opacity-80">Escrow Amount</p>
              <p className="text-3xl font-bold">₹12L</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
              <p className="text-sm opacity-80">Network Health</p>
              <p className="text-3xl font-bold">99%</p>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

