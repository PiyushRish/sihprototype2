'use client';

import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { ShoppingCart, TrendingUp, DollarSign, Users } from 'lucide-react';

export default function MarketplacePage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'farmer';

  const activeOrders = [
    { crop: 'Soybean', quantity: '500Q', price: '₹5,450/Q', type: 'Buy', user: 'Processor Ltd' },
    { crop: 'Mustard', quantity: '300Q', price: '₹8,500/Q', type: 'Sell', user: 'FPO Group' },
    { crop: 'Groundnut', quantity: '200Q', price: '₹6,950/Q', type: 'Buy', user: 'Exporter Inc' },
    { crop: 'Sesame', quantity: '100Q', price: '₹12,300/Q', type: 'Sell', user: 'Aggregator Co' },
  ];

  const marketStats = [
    { label: 'Total Volume', value: '₹2.5Cr', icon: TrendingUp, color: 'bg-blue-500' },
    { label: 'Active Orders', value: '156', icon: ShoppingCart, color: 'bg-green-500' },
    { label: 'Market Spread', value: '₹150/Q', icon: DollarSign, color: 'bg-purple-500' },
    { label: 'Participants', value: '423', icon: Users, color: 'bg-yellow-500' },
  ];

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <ShoppingCart size={40} />
                Live Marketplace
              </h1>
              <p className="text-lg opacity-90">Real-time orderbook matching & trading</p>
            </div>
            <div className="text-8xl opacity-20">🏪</div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {marketStats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="text-white" size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Order Book */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <TrendingUp className="text-green-500" />
            Active Order Book
          </h2>
          <div className="space-y-3">
            {activeOrders.map((order, i) => (
              <div
                key={i}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-green-50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-2 h-12 rounded ${
                    order.type === 'Buy' ? 'bg-green-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <p className="font-bold text-gray-800">{order.crop}</p>
                    <p className="text-sm text-gray-600">{order.user}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-800">{order.quantity}</p>
                  <p className="text-sm text-gray-600">{order.price}</p>
                </div>
                <button className={`px-4 py-2 rounded-lg font-semibold ${
                  order.type === 'Buy'
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : 'bg-red-100 text-red-700 hover:bg-red-200'
                } transition-colors`}>
                  {order.type === 'Buy' ? 'Match' : 'Match'}
                </button>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Create Order */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-500 to-blue-500 rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Ready to Trade?</h3>
              <p className="opacity-90">Create your order and get matched instantly</p>
            </div>
            <button className="px-6 py-3 bg-white text-green-600 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Place Order →
            </button>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
