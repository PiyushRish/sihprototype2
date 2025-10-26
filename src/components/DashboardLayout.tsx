'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  TrendingUp,
  FileText,
  Map,
  Warehouse,
  Brain,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  BarChart3,
  Shield,
  Globe,
} from 'lucide-react';

interface DashboardLayoutProps {
  children: React.ReactNode;
  role: string;
}

export default function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { icon: Home, label: 'Dashboard', path: '/dashboard' },
    { icon: TrendingUp, label: 'Hedging', path: '/hedging' },
    { icon: FileText, label: 'Contracts', path: '/contracts' },
    { icon: Brain, label: 'AI Forecast', path: '/forecast' },
    { icon: Warehouse, label: 'Warehouse', path: '/warehouse' },
    { icon: Map, label: 'Geo Tracking', path: '/geotrack' },
    { icon: Users, label: 'Marketplace', path: '/marketplace' },
    { icon: Shield, label: 'Blockchain', path: '/blockchain' },
    { icon: BarChart3, label: 'Analytics', path: '/analytics' },
    { icon: Globe, label: 'Multilingual', path: '/language' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-yellow-50">
      {/* Top Navbar */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌾</span>
              <div>
                <h1 className="text-xl font-bold text-gray-800">Krishi Dhan Kavach</h1>
                <p className="text-xs text-gray-600 capitalize">{role} Portal</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              Connected
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <AnimatePresence>
          {sidebarOpen && (
            <motion.aside
              initial={{ x: -300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              transition={{ type: 'spring', damping: 25 }}
              className="w-64 bg-white shadow-xl min-h-[calc(100vh-80px)] p-6"
            >
              <nav className="space-y-2">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    whileHover={{ x: 5, scale: 1.02 }}
                    onClick={() => router.push(`${item.path}?role=${role}`)}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-green-50 text-gray-700 hover:text-green-600 transition-all"
                  >
                    <item.icon size={20} />
                    <span className="font-medium">{item.label}</span>
                  </motion.button>
                ))}
              </nav>

              {/* Quick Stats */}
              <div className="mt-8 p-4 bg-gradient-to-br from-green-500 to-yellow-500 rounded-xl text-white">
                <h3 className="font-bold mb-3">Quick Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Active Contracts</span>
                    <span className="font-bold">12</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Hedged Value</span>
                    <span className="font-bold">₹2.5L</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Risk Score</span>
                    <span className="font-bold">Low ✓</span>
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

