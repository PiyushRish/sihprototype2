'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { userRoles } from '@/data/userRoles';

export default function HomePage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState<string | null>(null);

  const handleRoleSelect = (roleId: string) => {
    setSelectedRole(roleId);
    setTimeout(() => {
      router.push(`/login?role=${roleId}`);
    }, 300);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${Math.random() * 10 + 5}px`,
              height: `${Math.random() * 10 + 5}px`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
              scale: [0.5, 1, 0.5],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="inline-block mb-6"
          >
            <div className="text-8xl mb-4">🌾</div>
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-yellow-600 mb-4">
            Krishi Dhan Kavach
          </h1>
          <p className="text-2xl text-gray-700 mb-2">
            Hedging Platform for Oilseed Price Risk Management
          </p>
          <p className="text-lg text-gray-600">
            Ministry of Agriculture &amp; Farmers Welfare (MoA&amp;FW)
          </p>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Blockchain Enabled
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
              AI Powered
            </span>
            <span className="flex items-center gap-1">
              <span className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></span>
              Smart Contracts
            </span>
          </div>
        </motion.div>

        {/* Role Selection */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Select Your Role
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {userRoles.map((role, index) => (
              <motion.div
                key={role.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleRoleSelect(role.id)}
                className="cursor-pointer group"
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-green-400">
                  <div className="text-5xl mb-4 text-center group-hover:animate-bounce">
                    {role.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 text-center mb-2">
                    {role.name}
                  </h3>
                  <p className="text-sm text-gray-600 text-center">
                    {role.description}
                  </p>
                  <div className={`mt-4 h-1 rounded-full ${role.color} transform group-hover:scale-x-110 transition-transform`}></div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Features Preview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-16 max-w-6xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
            Key Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: '🔐', title: 'Blockchain Security', desc: 'Immutable ledger for contracts' },
              { icon: '🤖', title: 'AI Forecasting', desc: 'Price prediction & analytics' },
              { icon: '📱', title: 'Mobile First', desc: 'Multilingual voice interface' },
              { icon: '🏗️', title: 'Smart Contracts', desc: 'Auto-settlement system' },
              { icon: '🌍', title: 'GPS Tracking', desc: 'Real-time geo-visibility' },
              { icon: '📚', title: 'Education Mode', desc: 'Simulation & training' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="bg-white rounded-xl p-6 shadow-md text-center"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h4 className="font-bold text-gray-800 mb-2">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

