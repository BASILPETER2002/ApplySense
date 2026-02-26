'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { TrendingUp, ChevronDown } from 'lucide-react';

export default function GrowingMarkets() {
    const { extractedSkills } = useAppStore();
    const [isExpanded, setIsExpanded] = useState(false);

    if (extractedSkills.length === 0) return null;

    const markets = [
        { name: "AI Application Engineering", status: "Rapid Growth", icon: "🔼", color: "text-emerald-400", bgColor: "bg-emerald-500/10" },
        { name: "DevOps / SRE", status: "Stable", icon: "🟢", color: "text-blue-400", bgColor: "bg-blue-500/10" },
        { name: "Manual QA Testing", status: "Shrinking", icon: "🔽", color: "text-rose-400", bgColor: "bg-rose-500/10" }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 border border-zinc-800 bg-zinc-900/40 rounded-2xl backdrop-blur-sm h-full"
        >
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-indigo-400" />
                Growing Job Markets
            </h3>
            <div className="flex items-center justify-between mb-6">
                <p className="text-zinc-400 text-sm leading-relaxed">
                    Market directions for roles adjacent to your current career trajectory.
                </p>
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-1 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors shrink-0"
                >
                    {isExpanded ? 'Hide Details' : 'View Markets'}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                </button>
            </div>

            <AnimatePresence>
                {isExpanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="space-y-3 pt-2">
                            {markets.map((market, index) => (
                                <div key={index} className="flex flex-col sm:flex-row sm:items-center justify-between p-3.5 bg-zinc-800/50 rounded-xl border border-zinc-700/50 hover:border-indigo-500/30 transition-colors gap-3">
                                    <span className="text-zinc-200 font-medium text-sm">{market.name}</span>
                                    <div className="flex items-center gap-2 bg-zinc-900 px-2 py-1 rounded-lg border border-zinc-800">
                                        <span className="text-sm leading-none">{market.icon}</span>
                                        <span className={`text-[11px] font-bold tracking-wide uppercase ${market.color}`}>
                                            {market.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
