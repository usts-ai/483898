import React from "react";
import { motion } from "framer-motion";
import { IconArrowUp } from "./icons";

interface StatCardProps {
  label: string;
  value: string;
  change: string;
  trend: "up" | "down";
  color: string;
  index: number;
}

const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  change,
  trend,
  color,
  index,
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1 * index, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    whileHover={{ y: -4, transition: { duration: 0.2 } }}
    className="relative group rounded-2xl p-5 bg-white/[0.03] border border-white/10 backdrop-blur-sm overflow-hidden cursor-default"
  >
    <motion.div
      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
      style={{
        background: `radial-gradient(circle at 50% 0%, ${color}15 0%, transparent 70%)`,
      }}
    />
    <div
      className="absolute top-0 left-0 right-0 h-[2px] opacity-60"
      style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
    />

    <div className="relative z-10">
      <p className="text-white/50 text-xs font-medium mb-2">{label}</p>
      <div className="flex items-end justify-between">
        <motion.p
          className="text-2xl sm:text-3xl font-bold text-white"
          initial={{ scale: 0.5 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2 + index * 0.1, type: "spring", stiffness: 200 }}
        >
          {value}
        </motion.p>
        <motion.span
          className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-full ${
            trend === "up"
              ? "text-[#92FE9D] bg-[#92FE9D]/10"
              : "text-red-400 bg-red-400/10"
          }`}
          whileHover={{ scale: 1.1 }}
        >
          {trend === "up" && <IconArrowUp className="w-3 h-3" />}
          {change}
        </motion.span>
      </div>
    </div>
  </motion.div>
);

export default StatCard;
