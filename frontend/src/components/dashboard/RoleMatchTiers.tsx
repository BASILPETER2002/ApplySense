'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Target, ChevronDown } from 'lucide-react';

export default function RoleMatchTiers() {
    const { extractedSkills } = useAppStore();
    const [isExpanded, setIsExpanded] = useState(false);

    if (extractedSkills.length === 0) return null;

    const tiers = [
        {
            title: "Immediate Roles",
            description: "Based on current skill overlap.",
            roles: ["Backend Software Engineer", "API Developer"],
            badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
        },
        {
            title: "Stretch Roles",
            description: "Requires small upskilling.",
            roles: ["Cloud Infrastructure Engineer", "DevOps Engineer"],
            badge: "bg-amber-500/10 text-amber-400 border-amber-500/20"
        },
        {
            title: "Future Roles",
            description: "Strategic long-term targets.",
            roles: ["AI Systems Architect", "Principal Engineer"],
            badge: "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
        }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="col-span-1 md:col-span-2 p-6 border border-zinc-800 bg-zinc-900/40 rounded-2xl backdrop-blur-sm h-full"
        >
            <h3 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
                <Target className="w-5 h-5 text-indigo-400" />
                Jobs You Can Apply For
            </h3>
            <div className="flex items-center justify-between mb-6">
                <p className="text-zinc-400 text-sm leading-relaxed">
                    Your targeted application strategy based on vector alignment and missing skill depth.
                </p>
                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-1 text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors shrink-0"
                >
                    {isExpanded ? 'Hide Tiers' : 'View Strategy'}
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
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                            {tiers.map((tier, index) => (
                                <div key={index} className={`p-4 bg-zinc-800/30 rounded-xl border hover:bg-zinc-800/50 transition-colors ${tier.badge.split(' ')[2]}`}>
                                    <div className="mb-4">
                                        <span className={`text-[10px] uppercase tracking-wider font-bold mb-2 inline-block px-2 py-0.5 rounded ${tier.badge.split(' ').slice(0, 2).join(' ')}`}>
                                            Tier {index + 1}
                                        </span>
                                        <h4 className="font-semibold text-zinc-200 mt-1">{tier.title}</h4>
                                        <p className="text-xs text-zinc-500 mt-1">{tier.description}</p>
                                    </div>
                                    <div className="flex flex-col gap-2">
                                        {tier.roles.map((role, i) => (
                                            <span key={i} className="text-xs font-medium px-2.5 py-1.5 bg-zinc-900 border border-zinc-700 text-zinc-300 rounded-md shadow-sm">
                                                {role}
                                            </span>
                                        ))}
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
