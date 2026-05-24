import React from "react";
import { motion } from "framer-motion";
import { recentDeployments } from "../data/mockData";

const RecentDeployments: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.45, duration: 0.6 }}
    className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm p-4 sm:p-6"
    id="sites"
  >
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-white font-bold text-lg">Deploiements recents</h3>
        <p className="text-white/40 text-sm mt-1">Sites generes et deployes automatiquement</p>
      </div>
      <motion.button
        className="text-xs font-semibold px-3 py-1.5 rounded-lg bg-[#007BFF]/10 text-[#40E0D0] border border-[#007BFF]/20 hover:bg-[#007BFF]/20 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Voir tout
      </motion.button>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {recentDeployments.map((site, i) => (
        <motion.div
          key={site.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 * i }}
          whileHover={{ y: -3 }}
          className="group relative flex gap-4 p-3 rounded-xl bg-white/[0.02] border border-white/8 hover:border-[#40E0D0]/30 transition-all overflow-hidden"
        >
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-lg overflow-hidden">
            <img
              src={site.image}
              alt={site.client}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <span className="absolute bottom-1 left-1 text-[10px] font-bold text-[#92FE9D]">
              {site.score}%
            </span>
          </div>

          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <h4 className="text-white text-sm font-semibold truncate">{site.client}</h4>
            <p className="text-white/40 text-xs mt-0.5">{site.ville}</p>
            <div className="flex items-center gap-2 mt-2">
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  site.status === "En ligne"
                    ? "bg-[#92FE9D]/10 text-[#92FE9D]"
                    : "bg-[#007BFF]/10 text-[#40E0D0]"
                }`}
              >
                {site.status}
              </span>
              <span className="text-white/30 text-[10px]">{site.date}</span>
            </div>
          </div>

          <motion.div
            className="absolute top-0 right-0 w-16 h-16 opacity-0 group-hover:opacity-100 transition-opacity"
            style={{
              background: "radial-gradient(circle at 100% 0%, #40E0D020 0%, transparent 70%)",
            }}
          />
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default RecentDeployments;
