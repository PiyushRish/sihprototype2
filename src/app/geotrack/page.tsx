'use client';

import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { MapPin, Navigation, Globe } from 'lucide-react';

export default function GeoTrackPage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'farmer';

  const trackingData = [
    { id: 'TRK001', crop: 'Soybean', location: 'Indore, MP', status: 'In Transit', lat: 22.7196, lng: 75.8577 },
    { id: 'TRK002', crop: 'Mustard', location: 'Jaipur, Rajasthan', status: 'At Warehouse', lat: 26.9124, lng: 75.7873 },
    { id: 'TRK003', crop: 'Groundnut', location: 'Ahmedabad, Gujarat', status: 'Delivered', lat: 23.0225, lng: 72.5714 },
  ];

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-500 to-cyan-600 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center gap-4 mb-4">
            <Globe size={48} />
            <div>
              <h1 className="text-4xl font-bold">Geo-Visibility Tracking</h1>
              <p className="text-lg opacity-90">Real-time GPS monitoring & blockchain verification</p>
            </div>
          </div>
        </motion.div>

        {/* Map Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl shadow-lg overflow-hidden"
        >
          <div className="h-96 bg-gradient-to-br from-green-100 to-blue-100 relative">
            {/* Simulated Map */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-8xl mb-4">🗺️</div>
                <p className="text-2xl font-bold text-gray-700">Interactive GPS Map</p>
                <p className="text-gray-600 mt-2">Real-time tracking with satellite view</p>
              </div>
            </div>
            
            {/* Location Markers */}
            {trackingData.map((item, i) => (
              <motion.div
                key={i}
                className="absolute cursor-pointer"
                style={{
                  left: `${30 + i * 30}%`,
                  top: `${40 + i * 20}%`,
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.2 }}
                whileHover={{ scale: 1.2 }}
              >
                <div className="relative">
                  <MapPin size={40} className="text-red-500 drop-shadow-lg" />
                  <motion.div
                    className="absolute -top-2 -right-2 w-4 h-4 bg-green-500 rounded-full"
                    animate={{ scale: [1, 1.5, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Tracking Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trackingData.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-xl shadow-lg p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <Navigation className="text-blue-500" size={32} />
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  item.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                  item.status === 'In Transit' ? 'bg-yellow-100 text-yellow-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {item.status}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">{item.crop}</h3>
              <p className="text-sm text-gray-600 mb-4 flex items-center gap-2">
                <MapPin size={14} />
                {item.location}
              </p>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tracking ID</span>
                  <span className="font-mono font-bold">{item.id}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Coordinates</span>
                  <span className="font-mono">{item.lat.toFixed(4)}, {item.lng.toFixed(4)}</span>
                </div>
              </div>
              <motion.button
                whileHover={{ x: 5 }}
                className="mt-4 w-full flex items-center justify-center gap-2 text-blue-600 hover:text-blue-700"
              >
                View Full Details →
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* GPS Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-green-600 to-teal-600 rounded-xl shadow-lg p-8 text-white"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Navigation size={32} />
              </div>
              <div>
                <h3 className="text-2xl font-bold">GPS Active</h3>
                <p className="opacity-90">Real-time tracking enabled for all shipments</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90">Last Update</p>
              <p className="text-2xl font-bold">2 min ago</p>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}

