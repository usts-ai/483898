import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { performanceData } from "../data/mockData";

const tabs = [
  { id: "visiteurs", label: "Visiteurs", color: "#007BFF" },
  { id: "conversions", label: "Conversions", color: "#7B1FA2" },
  { id: "seo", label: "Score SEO", color: "#40E0D0" },
];

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-[#0d1225]/95 backdrop-blur-xl border border-white/10 rounded-xl p-3 shadow-xl"
    >
      <p className="text-white/60 text-xs mb-2">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}: {entry.value.toLocaleString("fr-FR")}
        </p>
      ))}
    </motion.div>
  );
};

const PerformanceChart: React.FC = () => {
  const [activeTab, setActiveTab] = useState("visiteurs");

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="relative rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm p-4 sm:p-6 overflow-hidden"
      id="vue-d-ensemble"
    >
      <motion.div
        className="absolute inset-0 pointer-events-none opacity-20"
        animate={{
          background: [
            "radial-gradient(circle at 0% 50%, #007BFF22 0%, transparent 50%)",
            "radial-gradient(circle at 100% 50%, #7B1FA222 0%, transparent 50%)",
            "radial-gradient(circle at 0% 50%, #007BFF22 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 6, repeat: Infinity }}
      />

      <motion.div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="text-white font-bold text-lg">Performances globales</h3>
          <p className="text-white/40 text-sm mt-1">Evolution sur les 6 derniers mois</p>
        </div>
        <div className="flex gap-1 p-1 bg-white/5 rounded-xl border border-white/10">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                activeTab === tab.id ? "text-white" : "text-white/40 hover:text-white/70"
              }`}
              whileTap={{ scale: 0.95 }}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="chart-tab"
                  className="absolute inset-0 rounded-lg"
                  style={{ background: `${tab.color}25`, border: `1px solid ${tab.color}40` }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <motion.div className="relative z-10 h-[220px] sm:h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={performanceData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="gradVisiteurs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#007BFF" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#007BFF" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradConversions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7B1FA2" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#7B1FA2" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="gradSeo" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#40E0D0" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#40E0D0" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="mois" tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 12 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }} />
            {(activeTab === "visiteurs" || activeTab === "all") && (
              <Area
                type="monotone"
                dataKey="visiteurs"
                name="Visiteurs"
                stroke="#007BFF"
                strokeWidth={2}
                fill="url(#gradVisiteurs)"
                animationDuration={1500}
              />
            )}
            {(activeTab === "conversions" || activeTab === "all") && (
              <Area
                type="monotone"
                dataKey="conversions"
                name="Conversions"
                stroke="#7B1FA2"
                strokeWidth={2}
                fill="url(#gradConversions)"
                animationDuration={1500}
              />
            )}
            {(activeTab === "seo" || activeTab === "all") && (
              <Area
                type="monotone"
                dataKey="seo"
                name="Score SEO"
                stroke="#40E0D0"
                strokeWidth={2}
                fill="url(#gradSeo)"
                animationDuration={1500}
              />
            )}
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
};

export default PerformanceChart;
