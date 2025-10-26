'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { FileText, CheckCircle, Clock, DollarSign } from 'lucide-react';

export default function ContractsPage() {
  const searchParams = useSearchParams();
  const [role, setRole] = useState('farmer');

  // ✅ Fix hydration mismatch on Netlify/Vercel by setting after mount
  useEffect(() => {
    const paramRole = searchParams.get('role');
    if (paramRole) setRole(paramRole);
  }, [searchParams]);

  const contracts = [
    { id: '#1234', crop: 'Soybean', price: '₹5,450/Q', quantity: '300Q', status: 'Active', expiry: '2024-02-15', counterparty: 'Processor Ltd' },
    { id: '#1235', crop: 'Mustard', price: '₹8,400/Q', quantity: '200Q', status: 'Active', expiry: '2024-03-01', counterparty: 'FPO Group' },
    { id: '#1236', crop: 'Groundnut', price: '₹6,900/Q', quantity: '150Q', status: 'Settled', expiry: '2024-01-10', counterparty: 'Exporter Inc' },
    { id: '#1237', crop: 'Sesame', price: '₹12,500/Q', quantity: '100Q', status: 'Active', expiry: '2024-02-20', counterparty: 'Aggregator Co' },
  ];

  const stats = [
    { label: 'Total Contracts', value: '12', icon: FileText, color: 'bg-blue-500' },
    { label: 'Active', value: '9', icon: Clock, color: 'bg-yellow-500' },
    { label: 'Settled', value: '3', icon: CheckCircle, color: 'bg-green-500' },
    { label: 'Total Value', value: '₹18.5L', icon: DollarSign, color: 'bg-purple-500' },
  ];

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <FileText size={40} />
                Smart Contracts
              </h1>
              <p className="text-lg opacity-90">Blockchain-secured forward contracts</p>
            </div>
            <div className="text-8xl opacity-20">📄</div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-2">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="text-white" size={24} />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-800">{stat.value}</h3>
              <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Contracts List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-800">My Contracts</h2>
            <button className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold">
              + New Contract
            </button>
          </div>

          <div className="space-y-4">
            {contracts.map((contract, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-5 bg-gray-50 rounded-xl hover:bg-green-50 transition-colors border-l-4 border-blue-500"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-800 flex items-center gap-2">
                      {contract.crop}
                      <span className="text-sm font-normal text-gray-600">{contract.id}</span>
                    </h3>
                    <p className="text-sm text-gray-600">{contract.counterparty}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      contract.status === 'Active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {contract.status}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Price</p>
                    <p className="font-bold text-gray-800">{contract.price}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Quantity</p>
                    <p className="font-bold text-gray-800">{contract.quantity}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Expiry</p>
                    <p className="font-bold text-gray-800">{contract.expiry}</p>
                  </div>
                </div>
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <button className="text-sm text-blue-600 hover:underline">View Details →</button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Blockchain Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">🔗 Contracts on Blockchain</h3>
              <p className="text-gray-300">
                All contracts are immutably stored on-chain for transparency and security
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-gray-400">Block</p>
                <p className="font-bold">#12,345</p>
              </div>
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
