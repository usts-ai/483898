import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IconBell, IconMenu, IconSearch } from "./icons";

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["Vue d ensemble", "Automatisations", "SEO", "Rapports"];

  return (
  <>
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0a0f1e]/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-[#007BFF]/5"
          : "bg-transparent"
      }`}
    >
      <motion.div
        className="absolute inset-0 opacity-30 pointer-events-none"
        animate={{
          background: [
            "radial-gradient(ellipse at 20% 50%, #007BFF22 0%, transparent 50%)",
            "radial-gradient(ellipse at 80% 50%, #7B1FA222 0%, transparent 50%)",
            "radial-gradient(ellipse at 20% 50%, #007BFF22 0%, transparent 50%)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      />

      <motion.div
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#00C9FF] via-[#007BFF] to-[#92FE9D]"
        initial={{ width: "0%" }}
        animate={{ width: scrolled ? "100%" : "0%" }}
        transition={{ duration: 0.4 }}
      />

      <motion.div
        className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 lg:h-[72px]"
      >
        <motion.div
          className="flex items-center gap-3"
          whileHover={{ scale: 1.02 }}
        >
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] flex items-center justify-center shadow-lg shadow-[#007BFF]/30">
              <span className="text-[#0a0f1e] font-black text-sm">AI</span>
            </div>
            <motion.div
              className="absolute -inset-1 rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] opacity-40 blur-sm -z-10"
              animate={{ opacity: [0.2, 0.5, 0.2] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
          <div className="hidden sm:block">
            <p className="text-white font-bold text-sm leading-tight">AgenceAuto</p>
            <p className="text-[#40E0D0] text-[10px] font-medium tracking-widest uppercase">Intelligence Artificielle</p>
          </div>
        </motion.div>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase().replace(/ /g, "-")}`}
              className="relative px-4 py-2 text-sm text-white/70 hover:text-white transition-colors group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              whileHover={{ y: -1 }}
            >
              {item}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] group-hover:w-3/4 transition-all duration-300 rounded-full" />
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <motion.button
            className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/60 hover:text-white hover:bg-white/10 transition-all text-sm"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <IconSearch className="w-4 h-4" />
            <span className="hidden md:inline">Rechercher...</span>
          </motion.button>

          <motion.button
            className="relative p-2 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <IconBell />
            <motion.span
              className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#92FE9D]"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.button>

          <motion.div
            className="hidden sm:flex items-center gap-2 pl-2 border-l border-white/10"
            whileHover={{ scale: 1.02 }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#7B1FA2] to-[#007BFF] flex items-center justify-center text-white text-xs font-bold">
              AD
            </div>
            <motion.div className="hidden md:block">
              <p className="text-white text-xs font-semibold">Admin</p>
              <p className="text-white/40 text-[10px]">Superviseur</p>
            </motion.div>
          </motion.div>

          <motion.button
            className="lg:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <IconMenu />
          </motion.button>
        </div>
      </motion.div>
    </motion.header>

    <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-40 lg:hidden"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMenuOpen(false)}
          />
          <motion.nav
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="absolute right-0 top-0 bottom-0 w-72 bg-[#0a0f1e]/95 backdrop-blur-xl border-l border-white/10 p-6 pt-20"
          >
            {navLinks.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase().replace(/ /g, "-")}`}
                className="block py-3 px-4 text-white/80 hover:text-white hover:bg-white/5 rounded-xl transition-all text-sm font-medium"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.05 * i }}
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </motion.a>
            ))}
          </motion.nav>
        </motion.div>
      )}
    </AnimatePresence>
  </>
  );
};

export default Header;
