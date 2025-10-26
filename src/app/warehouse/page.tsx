'use client';

import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import DashboardLayout from '@/components/DashboardLayout';
import { Warehouse, Shield, FileText, MapPin } from 'lucide-react';

export default function WarehousePage() {
  const searchParams = useSearchParams();
  const role = searchParams.get('role') || 'farmer';

  const receipts = [
    { id: 'WR-2024-001', crop: 'Soybean', quantity: '300Q', grade: 'A', warehouse: 'Green Storage', location: 'Maharashtra', tokenized: true },
    { id: 'WR-2024-002', crop: 'Mustard', quantity: '200Q', grade: 'A+', warehouse: 'Farm Storage', location: 'Rajasthan', tokenized: true },
    { id: 'WR-2024-003', crop: 'Groundnut', quantity: '150Q', grade: 'B', warehouse: 'Agri Logistics', location: 'Gujarat', tokenized: true },
  ];

  return (
    <DashboardLayout role={role}>
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-8 text-white shadow-2xl"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 flex items-center gap-3">
                <Warehouse size={40} />
                Warehouse Receipts
              </h1>
              <p className="text-lg opacity-90">Tokenized receipts on blockchain</p>
            </div>
            <div className="text-8xl opacity-20">🏢</div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <motion.div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Receipts</p>
                <p className="text-3xl font-bold text-gray-800">3</p>
              </div>
              <FileText className="text-blue-500" size={40} />
            </div>
          </motion.div>
          <motion.div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Tokenized</p>
                <p className="text-3xl font-bold text-gray-800">3</p>
              </div>
              <Shield className="text-green-500" size={40} />
            </div>
          </motion.div>
          <motion.div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Storage</p>
                <p className="text-3xl font-bold text-gray-800">650Q</p>
              </div>
              <Warehouse className="text-purple-500" size={40} />
            </div>
          </motion.div>
          <motion.div className="bg-white rounded-xl shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Warehouses</p>
                <p className="text-3xl font-bold text-gray-800">3</p>
              </div>
              <MapPin className="text-yellow-500" size={40} />
            </div>
          </motion.div>
        </div>

        {/* Receipts List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-xl shadow-lg p-6"
        >
          <h2 className="text-xl font-bold text-gray-800 mb-6">Tokenized Receipts</h2>
          <div className="space-y-4">
            {receipts.map((receipt, i) => (
              <div key={i} className="p-5 bg-gray-50 rounded-xl hover:bg-green-50 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <h3 className="font-bold text-gray-800">{receipt.crop} - {receipt.id}</h3>
                    <p className="text-sm text-gray-600">{receipt.warehouse} • {receipt.location}</p>
                  </div>
                  {receipt.tokenized && (
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded text-xs font-semibold flex items-center gap-1">
                      <Shield size={12} /> Blockchain Secured
                    </span>
                  )}
                </div>
                <div className="grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <p className="text-gray-600">Quantity</p>
                    <p className="font-bold">{receipt.quantity}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Grade</p>
                    <p className="font-bold">{receipt.grade}</p>
                  </div>
                  <div>
                    <p className="text-gray-600">Location</p>
                    <p className="font-bold">{receipt.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Upload Receipt */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-500 to-green-500 rounded-xl shadow-lg p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold mb-2">Upload New Receipt</h3>
              <p className="opacity-90">Scan QR code or upload photo to tokenize</p>
            </div>
            <button className="px-6 py-3 bg-white text-green-600 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Upload →
            </button>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
