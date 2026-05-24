import React from "react";
import { motion } from "framer-motion";
import { IconLinkedIn, IconTwitter, IconGithub } from "./icons";

const footerLinks = {
  produit: ["Dashboard", "Automatisations", "SEO", "Rapports"],
  entreprise: ["A propos", "Carriere", "Blog", "Contact"],
  legal: ["Mentions legales", "Confidentialite", "CGU", "Cookies"],
};

const socialLinks = [
  { icon: IconLinkedIn, label: "LinkedIn", href: "#" },
  { icon: IconTwitter, label: "Twitter", href: "#" },
  { icon: IconGithub, label: "GitHub", href: "#" },
];

const Footer: React.FC = () => (
  <motion.footer
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8 }}
    className="relative mt-8 border-t border-white/10 bg-[#080c18]/80 backdrop-blur-xl overflow-hidden"
    id="rapports"
  >
    <motion.div
      className="absolute inset-0 pointer-events-none"
      animate={{
        background: [
          "radial-gradient(ellipse at 0% 100%, #007BFF15 0%, transparent 50%)",
          "radial-gradient(ellipse at 100% 100%, #7B1FA215 0%, transparent 50%)",
          "radial-gradient(ellipse at 0% 100%, #007BFF15 0%, transparent 50%)",
        ],
      }}
      transition={{ duration: 10, repeat: Infinity }}
    />

    <div className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 mb-10">
        <div className="col-span-2 sm:col-span-1">
          <motion.div className="flex items-center gap-3 mb-4" whileHover={{ scale: 1.02 }}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D] flex items-center justify-center">
              <span className="text-[#0a0f1e] font-black text-sm">AI</span>
            </div>
            <div>
              <p className="text-white font-bold">AgenceAuto</p>
              <p className="text-[#40E0D0] text-[10px] tracking-widest uppercase">IA pour TPE</p>
            </div>
          </motion.div>
          <p className="text-white/40 text-sm leading-relaxed max-w-xs">
            Automatisation complete pour agences web dediees aux TPE francaises. Plus de 500 clients sans intervention manuelle.
          </p>

          <div className="flex gap-3 mt-5">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#40E0D0] hover:border-[#40E0D0]/30 hover:bg-[#40E0D0]/5 transition-all"
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon className="w-4 h-4" />
              </motion.a>
            ))}
          </div>
        </div>

        {Object.entries(footerLinks).map(([category, links]) => (
          <div key={category}>
            <h4 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4 capitalize">
              {category}
            </h4>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    className="text-white/40 text-sm hover:text-white transition-colors inline-block relative group"
                    whileHover={{ x: 4 }}
                  >
                    {link}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] group-hover:w-full transition-all duration-300" />
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <motion.div
        className="pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <p className="text-white/30 text-xs text-center sm:text-left">
          2026 AgenceAuto. Tous droits reserves. Propulse par React, Next.js et intelligence artificielle.
        </p>
        <motion.div
          className="flex items-center gap-2 text-xs text-white/30"
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <span className="w-2 h-2 rounded-full bg-[#92FE9D]" />
          Tous les systemes operationnels
        </motion.div>
      </motion.div>
    </div>
  </motion.footer>
);

export default Footer;
