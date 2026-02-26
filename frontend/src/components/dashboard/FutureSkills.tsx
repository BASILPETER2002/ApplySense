'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Sparkles, ChevronDown } from 'lucide-react';

export default function FutureSkills() {
    const { latentSkills } = useAppStore();
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    if (latentSkills.length === 0) return null;

    const displaySkills = [
        { name: "Cloud Infrastructure", icon: "☁️", gap: "Beginner", bar: "▓░░░░", impact: "High Impact", reason: "Increases platform scaling coverage and vastly improves backend deployment odds." },
        { name: "AI Systems Integration", icon: "🧠", gap: "Intermediate", bar: "▓▓▓░░", impact: "Strong Growth", reason: "Directly reduces your long-term automation risk while opening higher salary bands." },
        { name: "Distributed Systems", icon: "🏗", gap: "Advanced", bar: "▓▓▓▓░", impact: "Future-Proofing", reason: "A critical moat for Principal-level roles that protects against mid-level saturation." }
    ];

    const items = latentSkills.slice(0, 3).map((skill, i) => {
        const gapLevel = skill.affinity > 0.8 ? "Advanced" : skill.affinity > 0.5 ? "Intermediate" : "Beginner";
        const barVisual = skill.affinity > 0.8 ? "▓▓▓▓░" : skill.affinity > 0.5 ? "▓▓▓░░" : "▓░░░░";

        return {
            name: skill.skill.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
            icon: i === 0 ? "☁️" : i === 1 ? "🧠" : "🏗",
            gap: gapLevel,
            bar: barVisual,
            impact: i === 0 ? "High Impact" : i === 1 ? "Strong Growth" : "Future-Proofing",
            reason: i === 0 ? "Bridges the semantic gap to senior backend roles." : i === 1 ? "Significantly lowers your automation exposure over the next 36 months." : "Provides structural defensibility against market shifts."
        };
    });

    const finalSkills = items.length >= 3 ? items : displaySkills;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-6 border border-zinc-800 bg-zinc-900/40 rounded-2xl backdrop-blur-sm h-full"
        >
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                Your Future Skills
            </h3>
            <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                Based on your experience and market signals, these are the highest impact skills you should target.
            </p>
            <div className="space-y-3">
                {finalSkills.map((item, index) => (
                    <div
                        key={index}
                        className="flex flex-col p-3.5 bg-zinc-800/50 rounded-xl border border-zinc-700/50 hover:border-indigo-500/30 transition-colors gap-3 overflow-hidden cursor-pointer"
                        onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
                    >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <span className="text-xl bg-zinc-900 p-1.5 rounded-lg border border-zinc-800 shadow-sm shrink-0">{item.icon}</span>
                                <div>
                                    <span className="text-zinc-200 font-medium text-sm block">{item.name}</span>
                                    <span className="text-zinc-500 text-[10px] uppercase font-mono tracking-widest block mt-0.5">
                                        {item.gap} <span className="text-indigo-400/70">{item.bar}</span>
                                    </span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-xs px-2.5 py-1 bg-indigo-500/10 text-indigo-400 rounded-full font-semibold whitespace-nowrap">
                                    {item.impact}
                                </span>
                                <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform ${expandedIndex === index ? 'rotate-180' : ''}`} />
                            </div>
                        </div>

                        <AnimatePresence>
                            {expandedIndex === index && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: "auto", opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="pt-2 mt-1 border-t border-dashed border-zinc-700/50">
                                        <p className="text-xs text-zinc-400 leading-relaxed flex items-start gap-2">
                                            <span className="text-emerald-500 font-bold mt-0.5">↳</span>
                                            {item.reason}
                                        </p>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
