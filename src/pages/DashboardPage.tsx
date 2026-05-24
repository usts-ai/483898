import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import StatCard from "../components/StatCard";
import PerformanceChart from "../components/PerformanceChart";
import AutomationCards from "../components/AutomationCards";
import RecentDeployments from "../components/RecentDeployments";
import SeoChart from "../components/SeoChart";
import CommunicationSequences from "../components/CommunicationSequences";
import { stats } from "../data/mockData";
import { IconMenu } from "../components/icons";

const sectionVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: { opacity: 0, y: -10, transition: { duration: 0.3 } },
};

const DashboardPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case "overview":
        return (
          <motion.div
            key="overview"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {stats.map((stat, i) => (
                <StatCard key={stat.id} {...stat} index={i} />
              ))}
            </div>
            <PerformanceChart />
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
              <RecentDeployments />
              <SeoChart />
            </div>
          </motion.div>
        );
      case "sites":
        return (
          <motion.div key="sites" variants={sectionVariants} initial="hidden" animate="visible" exit="exit">
            <RecentDeployments />
          </motion.div>
        );
      case "seo":
        return (
          <motion.div key="seo" variants={sectionVariants} initial="hidden" animate="visible" exit="exit">
            <SeoChart />
          </motion.div>
        );
      case "automations":
        return (
          <motion.div key="automations" variants={sectionVariants} initial="hidden" animate="visible" exit="exit">
            <AutomationCards />
          </motion.div>
        );
      case "communications":
        return (
          <motion.div key="communications" variants={sectionVariants} initial="hidden" animate="visible" exit="exit">
            <CommunicationSequences />
          </motion.div>
        );
      case "reports":
        return (
          <motion.div
            key="reports"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="space-y-6"
          >
            <PerformanceChart />
            <CommunicationSequences />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-[#060912] text-white overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div
          className="absolute inset-0"
          animate={{
            background: [
              "radial-gradient(ellipse at 20% 0%, #007BFF12 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, #7B1FA212 0%, transparent 50%)",
              "radial-gradient(ellipse at 80% 0%, #7B1FA212 0%, transparent 50%), radial-gradient(ellipse at 20% 100%, #007BFF12 0%, transparent 50%)",
              "radial-gradient(ellipse at 20% 0%, #007BFF12 0%, transparent 50%), radial-gradient(ellipse at 80% 100%, #7B1FA212 0%, transparent 50%)",
            ],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl"
          style={{ background: "linear-gradient(135deg, #667eea, #764ba2)" }}
          animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl"
          style={{ background: "linear-gradient(90deg, #00C9FF, #92FE9D)" }}
          animate={{ x: [0, -40, 0], y: [0, 40, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <Header />

      <div className="relative z-10 flex pt-16 lg:pt-[72px]">
        <Sidebar
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <main className="flex-1 min-w-0">
          <div className="px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-[1200px]">
            <motion.button
              className="lg:hidden mb-4 flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-white/70 text-sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              whileTap={{ scale: 0.95 }}
            >
              <IconMenu className="w-5 h-5" />
              Menu
            </motion.button>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="mb-8"
            >
              <motion.div
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#007BFF]/10 border border-[#007BFF]/20 text-[#40E0D0] text-xs font-semibold mb-4"
                animate={{ boxShadow: ["0 0 0px #007BFF00", "0 0 20px #007BFF30", "0 0 0px #007BFF00"] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#92FE9D] animate-pulse" />
                Plateforme d automatisation active
              </motion.div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white leading-tight">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="block"
                >
                  Tableau de bord
                </motion.span>
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                  className="block bg-gradient-to-r from-[#00C9FF] via-[#007BFF] to-[#92FE9D] bg-clip-text text-transparent"
                >
                  Agence Web Automatisee
                </motion.span>
              </h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-white/40 text-sm sm:text-base mt-3 max-w-2xl"
              >
                Supervisez vos automatisations, deploiements de sites web, fiches Google Business et performances SEO pour plus de 500 clients TPE.
              </motion.p>
            </motion.div>

            <AnimatePresence mode="wait">
              {renderSection()}
            </AnimatePresence>

            {activeSection === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="mt-6 space-y-6"
              >
                <AutomationCards />
                <CommunicationSequences />
              </motion.div>
            )}
          </div>

          <Footer />
        </main>
      </div>

      {sidebarOpen && (
        <div
          className="lg:hidden fixed inset-0 bg-black/50 z-20 top-[64px]"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default DashboardPage;
