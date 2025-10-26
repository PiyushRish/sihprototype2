'use client';

import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { Settings as SettingsIcon, Bell, User, Shield } from 'lucide-react';

export default function SettingsPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'farmer';

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-gray-700 to-gray-900 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <SettingsIcon size={48} />
            <div>
              <h1 className="text-4xl font-bold">Settings</h1>
              <p className="text-lg opacity-90">Manage your profile and preferences</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <User className="mb-4 text-blue-500" size={32} />
            <h2 className="text-2xl font-bold mb-4">Profile Settings</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Full Name</label>
                <input type="text" className="w-full px-4 py-2 border rounded-lg" defaultValue="John Doe" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Phone</label>
                <input type="tel" className="w-full px-4 py-2 border rounded-lg" defaultValue="+91 98765 43210" />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Location</label>
                <input type="text" className="w-full px-4 py-2 border rounded-lg" defaultValue="Mumbai, Maharashtra" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <Bell className="mb-4 text-yellow-500" size={32} />
            <h2 className="text-2xl font-bold mb-4">Notifications</h2>
            <div className="space-y-4">
              {['Email Alerts', 'SMS Alerts', 'Push Notifications', 'Voice Reminders'].map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span>{item}</span>
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-6 bg-green-500 rounded-full relative"
                  >
                    <motion.div
                      layout
                      className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"
                    />
                  </motion.button>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <Shield className="mb-4 text-red-500" size={32} />
            <h2 className="text-2xl font-bold mb-4">Security</h2>
            <div className="space-y-4">
              <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                Change Password
              </button>
              <button className="w-full px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600">
                Enable 2FA
              </button>
              <button className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600">
                View API Keys
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl shadow-lg p-6"
          >
            <SettingsIcon className="mb-4 text-green-500" size={32} />
            <h2 className="text-2xl font-bold mb-4">Preferences</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold mb-2">Default Language</label>
                <select className="w-full px-4 py-2 border rounded-lg">
                  <option>Hindi</option>
                  <option>English</option>
                  <option>Tamil</option>
                  <option>Telugu</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Currency</label>
                <select className="w-full px-4 py-2 border rounded-lg">
                  <option>INR (₹)</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold mb-2">Theme</label>
                <select className="w-full px-4 py-2 border rounded-lg">
                  <option>Light</option>
                  <option>Dark</option>
                  <option>Auto</option>
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}

