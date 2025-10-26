'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { userRoles } from '@/data/userRoles';

export default function LoginPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const roleParam = searchParams.get('role') || 'farmer';
  
  const selectedRole = userRoles.find(r => r.id === roleParam) || userRoles[0];
  
  const [formData, setFormData] = useState({
    phone: '',
    name: '',
    location: '',
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login
    router.push(`/dashboard?role=${roleParam}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Login Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 border-2 border-green-100">
          {/* Header */}
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
              className="text-6xl mb-4 inline-block"
            >
              {selectedRole.icon}
            </motion.div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              {selectedRole.name} Login
            </h1>
            <p className="text-gray-600">{selectedRole.description}</p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="Enter your phone number"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:outline-none transition-all text-gray-900"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Enter your name"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:outline-none transition-all text-gray-900"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Location (GPS will be detected)
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="City, State"
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-green-500 focus:outline-none transition-all text-gray-900"
                required
              />
            </div>

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full bg-gradient-to-r from-green-500 to-yellow-500 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all"
            >
              Login & Continue
            </motion.button>
          </form>

          {/* Features Highlight */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-600 text-center mb-4">
              This platform provides:
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="flex items-center gap-2 text-gray-600">
                <span>🔐</span> Secure Blockchain
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>🤖</span> AI Forecasting
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>💼</span> Smart Contracts
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>📱</span> Mobile Support
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>🌍</span> GPS Tracking
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <span>🎓</span> Education Mode
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <motion.button
          onClick={() => router.push('/')}
          whileHover={{ x: -5 }}
          className="mt-6 text-gray-600 hover:text-gray-800 flex items-center gap-2"
        >
          <span>←</span> Back to Home
        </motion.button>
      </motion.div>
    </div>
  );
}

