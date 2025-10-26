'use client';

import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { BarChart3, TrendingUp, PieChart, Activity } from 'lucide-react';

export default function AnalyticsPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'farmer';

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <BarChart3 size={48} />
            <div>
              <h1 className="text-4xl font-bold">Analytics Dashboard</h1>
              <p className="text-lg opacity-90">Data-driven insights for decision making</p>
            </div>
          </div>
        </motion.div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { label: 'Total Volume', value: '24.5K Q', change: '+18%', color: 'bg-blue-500' },
            { label: 'Avg Price', value: '₹6,200/Q', change: '+5%', color: 'bg-green-500' },
            { label: 'Contracts', value: '1,234', change: '+12%', color: 'bg-purple-500' },
            { label: 'Settlement', value: '97.8%', change: '+2%', color: 'bg-yellow-500' },
          ].map((metric, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className={`${metric.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                <BarChart3 className="text-white" size={24} />
              </div>
              <p className="text-3xl font-bold text-gray-800 mb-1">{metric.value}</p>
              <p className="text-sm text-gray-600 mb-2">{metric.label}</p>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                {metric.change}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Price Trend */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <TrendingUp className="text-blue-500" />
              Price Trends
            </h2>
            <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg p-4 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">📈</div>
                <p className="text-xl font-bold text-gray-700">Interactive Price Chart</p>
                <p className="text-gray-600">Multi-crop comparison over time</p>
              </div>
            </div>
          </motion.div>

          {/* Distribution */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <PieChart className="text-purple-500" />
              Crop Distribution
            </h2>
            <div className="h-64 bg-gradient-to-br from-purple-50 to-pink-50 rounded-lg p-4 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🥧</div>
                <p className="text-xl font-bold text-gray-700">Pie Chart Visualization</p>
                <p className="text-gray-600">By volume and value</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Performance Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <Activity className="text-green-500" />
            Performance Metrics
          </h2>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 text-gray-700 font-semibold">Crop</th>
                  <th className="text-left py-3 text-gray-700 font-semibold">Current</th>
                  <th className="text-left py-3 text-gray-700 font-semibold">Avg 30D</th>
                  <th className="text-left py-3 text-gray-700 font-semibold">Volatility</th>
                  <th className="text-left py-3 text-gray-700 font-semibold">Trend</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { crop: 'Soybean', current: 5200, avg: 5100, vol: '22%', trend: 'up' },
                  { crop: 'Mustard', current: 8400, avg: 8600, vol: '18%', trend: 'down' },
                  { crop: 'Groundnut', current: 6800, avg: 6500, vol: '25%', trend: 'up' },
                ].map((row, i) => (
                  <motion.tr
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="py-4 font-semibold text-gray-800">{row.crop}</td>
                    <td className="py-4 font-bold">₹{row.current}/Q</td>
                    <td className="py-4 text-gray-600">₹{row.avg}/Q</td>
                    <td className="py-4">
                      <span className="px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
                        {row.vol}
                      </span>
                    </td>
                    <td className="py-4">
                      {row.trend === 'up' ? (
                        <span className="text-green-600 font-bold flex items-center gap-1">
                          ↗ +5.8%
                        </span>
                      ) : (
                        <span className="text-red-600 font-bold flex items-center gap-1">
                          ↘ -2.3%
                        </span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-8 text-white"
        >
          <h2 className="text-3xl font-bold mb-6">📊 AI Insights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white/20 rounded-lg p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-3">Market Outlook</h3>
              <p className="text-sm opacity-90">
                Soybean prices expected to rise 8-12% over next 30 days based on supply 
                constraints and import demand patterns.
              </p>
            </div>
            <div className="bg-white/20 rounded-lg p-6 backdrop-blur-sm">
              <h3 className="text-xl font-bold mb-3">Recommendation</h3>
              <p className="text-sm opacity-90">
                Consider entering forward contracts now to lock in current prices before 
                expected upward movement.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

