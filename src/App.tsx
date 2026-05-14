/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { TopAppBar, BottomNavBar, DesktopNav } from "./components/BaseLayout";
import { Dashboard } from "./components/Dashboard";
import { LeadDetail } from "./components/LeadDetail";
import { StudioPerformance } from "./components/StudioPerformance";
import { AutomationFlow } from "./components/AutomationFlow";
import { Integrations } from "./components/Integrations";
import { AIChat } from "./components/AIChat";
import { Settings } from "./components/Settings";
import { Checkout } from "./components/Checkout";
import { Auth } from "./components/Auth";
import { PlanSelection } from "./components/PlanSelection";
import Galaxy from "./components/react-bits/Galaxy";
import TargetCursor from "./components/react-bits/TargetCursor";
import { Loader } from "./components/Loader";
import { useAuth } from "./contexts/AuthContext";
import { useTranslation } from "./contexts/TranslationContext";

type Screen =
  | "dashboard"
  | "lead-detail"
  | "leads"
  | "ai"
  | "flows"
  | "settings"
  | "checkout"
  | "more"
  | "auth";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("dashboard");
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const { user, profile, loading: authLoading } = useAuth();
  const [showLoader, setShowLoader] = useState(true);
  const { t } = useTranslation();

  const renderScreen = () => {
    switch (currentScreen) {
      case "dashboard":
        return (
          <Dashboard onProjectClick={(id) => { setSelectedLeadId(id); setCurrentScreen("lead-detail"); }} />
        );
      case "lead-detail":
        return <LeadDetail leadId={selectedLeadId} onBack={() => setCurrentScreen("dashboard")} />;
      case "leads":
        return <StudioPerformance />;
      case "ai":
        return <AIChat />;
      case "flows":
        return <AutomationFlow />;
      case "settings":
        return <Settings />;
      case "checkout":
        return <Checkout />;
      case "more":
        return <StudioPerformance />;
      default:
        return (
          <Dashboard onProjectClick={(id) => { setSelectedLeadId(id); setCurrentScreen("lead-detail"); }} />
        );
    }
  };

  const getTitle = () => {
    switch (currentScreen) {
      case "dashboard":
        return t("dashboard.title");
      case "lead-detail":
        return "Lead Intelligence";
      case "leads":
        return "Performance";
      case "ai":
        return "AI Plugin Matrix";
      case "flows":
        return "Workflow Automations";
      case "settings":
        return "Configurações";
      case "more":
        return "Advanced Analytics";
      default:
        return "QCRM";
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col relative bg-zinc-950 text-white overflow-hidden"
      style={{ cursor: "none" }}
    >
      <TargetCursor />
      
      <AnimatePresence mode="wait">
        {showLoader && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 z-50 flex"
          >
            <Loader isLoading={authLoading} onComplete={() => setShowLoader(false)} />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="fixed inset-0 pointer-events-none z-0 opacity-80">
        <Galaxy
          mouseRepulsion={false}
          mouseInteraction={false}
          density={1.0}
          glowIntensity={0.3}
          saturation={0.6}
          hueShift={140}
        />
      </div>

      {!showLoader && (
        <>
          {!user ? (
            <Auth />
          ) : profile?.plan === "none" ? (
            <PlanSelection />
          ) : (
            <div className="flex-1 flex flex-col relative z-20 w-full overflow-hidden">
              <TopAppBar
                title={getTitle()}
                avatarUrl={
                  user.photoURL ||
                  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100&h=100"
                }
                onBack={
                  currentScreen === "lead-detail"
                    ? () => setCurrentScreen("dashboard")
                    : undefined
                }
              />

              <DesktopNav
                activeTab={currentScreen}
                onTabChange={(tab) => setCurrentScreen(tab as Screen)}
              />

              <main className="flex-1 overflow-x-hidden relative h-full">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentScreen}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.02 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full"
                  >
                    {renderScreen()}
                  </motion.div>
                </AnimatePresence>
              </main>

              <BottomNavBar
                activeTab={currentScreen}
                onTabChange={(tab) => setCurrentScreen(tab as Screen)}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
