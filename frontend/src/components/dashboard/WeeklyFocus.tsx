'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Target, CheckCircle2 } from 'lucide-react';

export default function WeeklyFocus() {
    const { extractedSkills } = useAppStore();

    if (extractedSkills.length === 0) return null;

    const actionItems = [
        "Improve Cloud fundamentals",
        "Build 1 production-level project",
        "Increase system design exposure"
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-6 bg-gradient-to-r from-indigo-500/10 to-emerald-500/10 border border-indigo-500/20 rounded-2xl relative overflow-hidden"
        >
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row gap-6 md:items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                        <Target className="w-5 h-5 text-indigo-400" />
                        What You Should Focus On This Week
                    </h3>
                    <p className="text-zinc-400 text-sm max-w-xl">
                        Based on your Career DNA and market trajectory, completing these targeted improvements will significantly increase your momentum and reduce automation risk.
                    </p>
                </div>

                <div className="flex flex-col gap-3 min-w-[280px]">
                    {actionItems.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 + (i * 0.1) }}
                            className="flex items-center gap-3 bg-zinc-900/50 border border-zinc-800/50 p-3 rounded-xl hover:border-indigo-500/30 transition-colors"
                        >
                            <div className="w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center shrink-0">
                                <span className="text-xs font-bold text-indigo-400">{i + 1}</span>
                            </div>
                            <span className="text-sm font-medium text-zinc-300">{item}</span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
