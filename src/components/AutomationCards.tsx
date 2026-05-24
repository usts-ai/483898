import React from "react";
import { motion } from "framer-motion";
import { automations } from "../data/mockData";

const AutomationCards: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.4, duration: 0.6 }}
    className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm p-4 sm:p-6"
    id="automatisations"
  >
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-white font-bold text-lg">Automatisations actives</h3>
        <p className="text-white/40 text-sm mt-1">Surveillance en temps reel des workflows</p>
      </div>
      <motion.span
        className="text-xs font-semibold px-3 py-1 rounded-full bg-[#92FE9D]/10 text-[#92FE9D] border border-[#92FE9D]/20"
        animate={{ opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        6 workflows
      </motion.span>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
      {automations.map((auto, i) => (
        <motion.div
          key={auto.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 * i }}
          whileHover={{ y: -3, transition: { duration: 0.2 } }}
          className="group relative rounded-xl p-4 bg-white/[0.02] border border-white/8 hover:border-[#007BFF]/30 transition-all overflow-hidden"
        >
          <motion.div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: "radial-gradient(circle at 50% 0%, #007BFF10 0%, transparent 70%)",
            }}
          />

          <div className="relative z-10">
            <div className="flex items-start justify-between mb-3">
              <h4 className="text-white text-sm font-semibold leading-tight pr-2">{auto.title}</h4>
              <span
                className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide ${
                  auto.status === "active"
                    ? "bg-[#92FE9D]/10 text-[#92FE9D]"
                    : "bg-orange-400/10 text-orange-400"
                }`}
              >
                {auto.status === "active" ? "Actif" : "En cours"}
              </span>
            </div>

            <p className="text-white/30 text-xs mb-3">{auto.channel}</p>

            <div className="flex items-center justify-between mb-2">
              <span className="text-white/50 text-xs">{auto.clients} clients</span>
              <span className="text-white font-bold text-sm">{auto.progress}%</span>
            </div>

            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{
                  background: auto.status === "active"
                    ? "linear-gradient(90deg, #00C9FF, #92FE9D)"
                    : "linear-gradient(90deg, #FF6600, #FFD700)",
                }}
                initial={{ width: 0 }}
                animate={{ width: `${auto.progress}%` }}
                transition={{ delay: 0.3 + i * 0.1, duration: 1, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default AutomationCards;
