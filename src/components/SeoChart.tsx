import React from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { seoData } from "../data/mockData";

const colors = ["#007BFF", "#7B1FA2", "#40E0D0", "#92FE9D", "#00C9FF"];

const SeoChart: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.5, duration: 0.6 }}
    className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm p-4 sm:p-6"
    id="seo"
  >
    <div className="mb-6">
      <h3 className="text-white font-bold text-lg">Classement SEO</h3>
      <p className="text-white/40 text-sm mt-1">Positions moyennes par mot-cle client</p>
    </div>

    <div className="h-[240px] sm:h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={seoData}
          layout="vertical"
          margin={{ top: 0, right: 10, left: 10, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 10]}
            reversed
            tick={{ fill: "rgba(255,255,255,0.4)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            label={{ value: "Position", position: "insideBottom", fill: "rgba(255,255,255,0.3)", fontSize: 11, offset: -5 }}
          />
          <YAxis
            type="category"
            dataKey="keyword"
            width={110}
            tick={{ fill: "rgba(255,255,255,0.6)", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              background: "rgba(13,18,37,0.95)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: 12,
              fontSize: 12,
            }}
            labelStyle={{ color: "rgba(255,255,255,0.6)" }}
            itemStyle={{ color: "#40E0D0" }}
            formatter={(value) => [`Position ${value ?? 0}`, "Rang"]}
          />
          <Bar dataKey="position" radius={[0, 6, 6, 0]} animationDuration={1200}>
            {seoData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} fillOpacity={0.85} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>

    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-white/5">
      {[
        { label: "Mots-cles suivis", value: "2 847" },
        { label: "Positions gagnees", value: "+156" },
        { label: "Articles publies", value: "48/semaine" },
      ].map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 + i * 0.1 }}
          className="text-center p-3 rounded-xl bg-white/[0.02]"
        >
          <p className="text-white font-bold text-sm sm:text-base">{stat.value}</p>
          <p className="text-white/40 text-[10px] sm:text-xs mt-1">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default SeoChart;
