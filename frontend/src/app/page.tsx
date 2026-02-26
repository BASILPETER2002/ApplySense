'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSocket } from '@/hooks/useSocket';
import { useAppStore } from '@/store/useAppStore';

// Import components
import MarketPulse from '@/components/dashboard/MarketPulse';
import ProgressiveIntelligenceUI from '@/components/dashboard/ProgressiveIntelligenceUI';
import SkillRadar from '@/components/dashboard/SkillRadar';
import InsightFeed from '@/components/dashboard/InsightFeed';
import QuickActions from '@/components/dashboard/QuickActions';
import AIStrategicBrain from '@/components/dashboard/AIStrategicBrain';
import WeeklyFocus from '@/components/dashboard/WeeklyFocus';
import FutureSkills from '@/components/dashboard/FutureSkills';
import GrowingMarkets from '@/components/dashboard/GrowingMarkets';
import RoleMatchTiers from '@/components/dashboard/RoleMatchTiers';
import CareerHealthRing from '@/components/dashboard/CareerHealthRing';
import CareerTrajectoryTimeline from '@/components/dashboard/CareerTrajectoryTimeline';
import DashboardOnboarding from '@/components/dashboard/DashboardOnboarding';

export default function DashboardPage() {
  useSocket();
  const { setUser, user, extractedSkills, isAdvancedMode, setIsAdvancedMode, momentumIndex, automationRiskPercentage } = useAppStore();
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    if (!user) {
      setUser({ id: '64d3b6f2c9e78a001c8e4b5a', email: 'test@example.com', token: 'mock-token' });
    }

    // Dynamic greeting based on time
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good morning');
    else if (hour < 18) setGreeting('Good afternoon');
    else setGreeting('Good evening');
  }, [user, setUser]);

  const getEmotionalBadge = () => {
    if (momentumIndex === null || automationRiskPercentage === null) return null;
    if (momentumIndex > 1.0 && automationRiskPercentage < 40) return { text: "You're on a strong upward trajectory", icon: "🟢", color: "text-emerald-400 font-medium" };
    if (automationRiskPercentage > 60) return { text: "Risk exposure rising", icon: "🔴", color: "text-rose-400 font-medium" };
    return { text: "Stable but needs acceleration", icon: "🟡", color: "text-amber-400 font-medium" };
  };

  const badge = getEmotionalBadge();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Header with animated gradient */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-emerald-500 flex items-center justify-center shadow-lg shadow-indigo-500/25">
                <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-white to-zinc-400 bg-clip-text text-transparent">
                {greeting}, {user?.email?.split('@')[0] || 'Alex'}
              </h1>
            </div>
            <p className="text-zinc-400 text-sm sm:text-base ml-13 flex items-center gap-3">
              {isAdvancedMode ? (
                <>🔬 <span className="text-indigo-400 font-medium">Engineer Mode</span> (Deep Analysis)</>
              ) : badge ? (
                <>
                  <span>{badge.icon}</span>
                  <span className={badge.color}>{badge.text}</span>
                </>
              ) : (
                <>🧭 Your <span className="text-emerald-400 font-medium">Career Guidance Report</span> is Ready</>
              )}
              <span className="text-zinc-600">|</span>
              <span className="text-xs font-mono bg-zinc-800/50 text-zinc-500 px-2 py-0.5 rounded border border-zinc-700/50">Market Model: 2026-Q1</span>
            </p>
          </div>

          <div className="flex flex-col items-end gap-3">
            <QuickActions />
            <div className="flex items-center gap-2 bg-zinc-900/80 p-1 rounded-xl border border-zinc-800 backdrop-blur-sm shadow-xl shadow-black/50">
              <button
                onClick={() => setIsAdvancedMode(false)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all ${!isAdvancedMode ? 'bg-zinc-800 text-white shadow-sm border border-zinc-700' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                🧑 Guidance Mode
              </button>
              <button
                onClick={() => setIsAdvancedMode(true)}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all flex items-center gap-1.5 ${isAdvancedMode ? 'bg-indigo-500/20 text-indigo-400 border border-indigo-500/30' : 'text-zinc-500 hover:text-zinc-300'}`}
              >
                🔬 Engineer Mode
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main content with staggered animations */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.1 }}
        className="space-y-8"
      >
        {/* Action First Placement (Guidance Mode) */}
        {!isAdvancedMode && (
          <>
            <CareerHealthRing />
            <WeeklyFocus />
          </>
        )}

        {/* Engineer Mode Pulse Section */}
        {isAdvancedMode && (
          <section>
            <MarketPulse />
          </section>
        )}

        {/* Action Placement (Engineer Mode - fallback beneath pulses if advanced) */}
        {isAdvancedMode && <WeeklyFocus />}

        {/* Main Grid: Same structure for both realities, differing content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column */}
          <div className="lg:col-span-2 space-y-8">
            <ProgressiveIntelligenceUI />

            {extractedSkills.length > 0 && (
              <AnimatePresence mode="wait">
                {!isAdvancedMode ? (
                  <motion.div
                    key="guidance"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <FutureSkills />
                    <GrowingMarkets />
                    <RoleMatchTiers />
                    <div className="sm:col-span-2">
                      <CareerTrajectoryTimeline />
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="advanced"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  >
                    <InsightFeed />
                    {/* Advanced Raw Export Block */}
                    <div className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm">
                      <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                        Raw JSON Pipeline
                      </h3>
                      <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800 font-mono text-[10px] text-zinc-500 overflow-x-auto">
                        <pre><code>{JSON.stringify({
                          vector_id: user?.id,
                          skills: extractedSkills.slice(0, 3)
                        }, null, 2)}</code></pre>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>

          {/* Right Column */}
          <div className="lg:col-span-1 space-y-8">
            <AnimatePresence mode="wait">
              {isAdvancedMode && (
                <motion.div
                  key="radar"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                >
                  <SkillRadar />
                </motion.div>
              )}
            </AnimatePresence>

            {extractedSkills.length > 0 && isAdvancedMode && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <AIStrategicBrain />
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Advisory Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-16 pt-8 border-t border-zinc-900/50 text-center"
      >
        <p className="text-[11px] text-zinc-600 font-medium">
          Predictions are advisory and based on statistical modeling of market signals.
        </p>
      </motion.footer>

      <DashboardOnboarding />
    </div>
  );
}
