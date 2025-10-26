"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import DashboardLayout from "@/components/DashboardLayout";
import {
  TrendingUp,
  Shield,
  Users,
  Clock,
  AlertCircle,
  CheckCircle,
  Activity,
  FileText,
  Brain,
  BarChart3,
} from "lucide-react";

// ----------------------------
// 1️⃣ Move logic to a sub-component
// ----------------------------
function DashboardContent() {
  const searchParams = useSearchParams();
  const role = searchParams.get("role") || "farmer";

  // Role-specific data
  const getDashboardContent = () => {
    switch (role) {
      case "farmer":
        return {
          stats: [
            { label: "My Contracts", value: "12", icon: FileText, color: "bg-blue-500", change: "+3 new" },
            { label: "Hedged Value", value: "₹4.2L", icon: TrendingUp, color: "bg-green-500", change: "+18%" },
            { label: "Yield Forecast", value: "1450kg", icon: Brain, color: "bg-purple-500", change: "↑ 5%" },
            { label: "Risk Score", value: "Low", icon: Shield, color: "bg-yellow-500", change: "✓ Safe" },
          ],
          title: "🌾 Farmer Dashboard",
          subtitle: "Protect your harvest with smart hedging",
          quickActions: [
            { label: "Create Forward Contract", icon: "📝", path: "/contracts" },
            { label: "Upload Warehouse Receipt", icon: "📸", path: "/warehouse" },
            { label: "Check AI Forecast", icon: "🤖", path: "/forecast" },
            { label: "View Marketplace", icon: "🏪", path: "/marketplace" },
            { label: "Geo Track My Produce", icon: "🌍", path: "/geotrack" },
            { label: "Chat with Assistant", icon: "💬", path: "/language" },
          ],
        };

      // 👇 keep your FPO / Aggregator logic same
      // (omitted here for brevity)
      default:
        return {
          stats: [
            { label: "Total Contracts", value: "24", icon: FileText, color: "bg-blue-500", change: "+12%" },
            { label: "Hedged Value", value: "₹4.2L", icon: TrendingUp, color: "bg-green-500", change: "+18%" },
            { label: "Active Users", value: "1,234", icon: Users, color: "bg-purple-500", change: "+5%" },
            { label: "Settlement Rate", value: "98%", icon: CheckCircle, color: "bg-yellow-500", change: "+2%" },
          ],
          title: "Welcome to Krishi Dhan Kavach",
          subtitle: "Complete hedging platform dashboard",
          quickActions: [
            { label: "Create Contract", icon: "📝", path: "/contracts" },
            { label: "View Marketplace", icon: "🏪", path: "/marketplace" },
            { label: "AI Forecast", icon: "🤖", path: "/forecast" },
            { label: "Geo Tracking", icon: "🌍", path: "/geotrack" },
          ],
        };
    }
  };

  const { stats, title, subtitle, quickActions } = getDashboardContent();

  // Your dashboard JSX remains exactly same
  return (
    <DashboardLayout role={role}>
      {/* all your <motion.div> sections as before */}
      <div className="p-4"> 
        <h1 className="text-3xl font-bold">{title}</h1>
        <p className="text-gray-500">{subtitle}</p>
        {/* ...the rest of your dashboard */}
      </div>
    </DashboardLayout>
  );
}

// ----------------------------
// 2️⃣ Wrap with <Suspense> in main export
// ----------------------------
export default function DashboardPage() {
  return (
    <Suspense fallback={<div className="p-6 text-gray-500">Loading dashboard...</div>}>
      <DashboardContent />
    </Suspense>
  );
}
