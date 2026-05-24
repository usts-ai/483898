import React from "react";
import { motion } from "framer-motion";
import { navItems } from "../data/mockData";
import { navIconMap } from "./icons";

interface SidebarProps {
  activeSection: string;
  onSectionChange: (section: string) => void;
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSectionChange,
  isOpen,
  onClose,
}) => {
  const sidebarContent = (
    <motion.div className="flex flex-col h-full">
      <div className="p-4 mb-2">
        <p className="text-[10px] font-semibold text-white/30 uppercase tracking-widest px-3">
          Navigation
        </p>
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item, i) => {
          const Icon = navIconMap[item.icon];
          const isActive = activeSection === item.id;

          return (
            <motion.button
              key={item.id}
              onClick={() => {
                onSectionChange(item.id);
                onClose();
              }}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative overflow-hidden group ${
                isActive
                  ? "text-white"
                  : "text-white/50 hover:text-white/80 hover:bg-white/5"
              }`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i }}
              whileHover={{ x: 4 }}
              whileTap={{ scale: 0.98 }}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute inset-0 bg-gradient-to-r from-[#007BFF]/20 to-[#7B1FA2]/10 border border-[#007BFF]/30 rounded-xl"
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                />
              )}
              <span className={`relative z-10 ${isActive ? "text-[#40E0D0]" : ""}`}>
                <Icon className="w-5 h-5" />
              </span>
              <span className="relative z-10">{item.label}</span>
              {isActive && (
                <motion.div
                  className="absolute right-3 w-1.5 h-1.5 rounded-full bg-[#92FE9D]"
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              )}
            </motion.button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <motion.div
          className="rounded-2xl p-4 bg-gradient-to-br from-[#007BFF]/10 to-[#7B1FA2]/10 border border-white/10"
          whileHover={{ scale: 1.02 }}
        >
          <motion.div className="flex items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-[#92FE9D] animate-pulse" />
            <span className="text-[#92FE9D] text-xs font-semibold">Systeme actif</span>
          </motion.div>
          <p className="text-white/60 text-xs leading-relaxed">
            512 clients geres automatiquement sans intervention manuelle.
          </p>
        </motion.div>
      </div>
    </motion.div>
  );

  return (
    <>
      <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-[#0d1225]/60 backdrop-blur-xl border-r border-white/5 h-[calc(100vh-72px)] sticky top-[72px]">
        {sidebarContent}
      </aside>

      {isOpen && (
        <motion.aside
          initial={{ x: -280 }}
          animate={{ x: 0 }}
          exit={{ x: -280 }}
          className="lg:hidden fixed left-0 top-[64px] bottom-0 w-64 z-30 bg-[#0d1225]/95 backdrop-blur-xl border-r border-white/10"
        >
          {sidebarContent}
        </motion.aside>
      )}
    </>
  );
};

export default Sidebar;
