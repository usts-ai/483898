import React from "react";
import { motion } from "framer-motion";
import { communicationSequences } from "../data/mockData";

const CommunicationSequences: React.FC = () => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.55, duration: 0.6 }}
    className="rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-sm p-4 sm:p-6"
    id="communications"
  >
    <div className="mb-6">
      <h3 className="text-white font-bold text-lg">Sequences de communication</h3>
      <p className="text-white/40 text-sm mt-1">Email et WhatsApp post-closing</p>
    </div>

    <div className="space-y-3">
      {communicationSequences.map((seq, i) => (
        <motion.div
          key={seq.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 * i }}
          whileHover={{ x: 4 }}
          className="group flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4 rounded-xl bg-white/[0.02] border border-white/8 hover:border-[#7B1FA2]/30 transition-all"
        >
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="text-white text-sm font-semibold">{seq.name}</h4>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  seq.channel === "Email"
                    ? "bg-[#007BFF]/10 text-[#40E0D0]"
                    : "bg-[#92FE9D]/10 text-[#92FE9D]"
                }`}
              >
                {seq.channel}
              </span>
            </div>
            <p className="text-white/30 text-xs mt-1">
              {seq.sent.toLocaleString("fr-FR")} envoyes · {seq.opened}% taux d ouverture
            </p>
          </div>

          <motion.div className="flex items-center gap-3 shrink-0">
            <div className="w-24 sm:w-32">
              <motion.div className="flex justify-between text-[10px] text-white/40 mb-1">
                <span>Ouverture</span>
                <span className="text-white font-semibold">{seq.opened}%</span>
              </motion.div>
              <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#7B1FA2] to-[#007BFF]"
                  initial={{ width: 0 }}
                  animate={{ width: `${seq.opened}%` }}
                  transition={{ delay: 0.4 + i * 0.1, duration: 0.8 }}
                />
              </div>
            </div>
            <span className="text-[10px] font-bold px-2 py-1 rounded-full bg-[#92FE9D]/10 text-[#92FE9D] uppercase">
              {seq.status}
            </span>
          </motion.div>
        </motion.div>
      ))}
    </div>
  </motion.div>
);

export default CommunicationSequences;
