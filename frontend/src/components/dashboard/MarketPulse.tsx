'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { TrendingUp, Activity, Target, ShieldAlert, Sparkles } from 'lucide-react';

export default function MarketPulse() {
    const { marketFitPercent, growthVelocity, automationRiskPercentage, momentumIndex, isAdvancedMode } = useAppStore();

    // Mathematical Safeguards
    const squashZScore = (z: number) => z > 5 ? z : z < -5 ? z : 1 / (1 + Math.exp(-z));

    // Value Clamping
    const safeFit = marketFitPercent !== null ? Math.min(Math.max(marketFitPercent, 0), 100) : null;
    const safeGrowth = growthVelocity !== null ? Math.min(Math.max(growthVelocity, 0), 100) : null;
    const safeRisk = automationRiskPercentage !== null ? Math.min(Math.max(automationRiskPercentage, 0), 100) : null;
    const safeMomentum = momentumIndex !== null ? Math.min(Math.max(momentumIndex, 0), 100) : null;

    const isAdvanced = isAdvancedMode;

    const metrics = [
        {
            label: 'Market Alignment',
            rawValue: safeFit,
            advancedValue: safeFit !== null ? `${safeFit.toFixed(1)}% fit` : '0%',
            normalValue: safeFit === null ? 'Pending...' : safeFit >= 80 ? '🎯 You have a solid chance.' : safeFit >= 50 ? '⚖️ Fair Match' : '⚠️ Low Match',
            normalDescription: safeFit === null ? 'Upload a resume to analyze.' : safeFit >= 80 ? 'With two more targeted improvements, your odds increase significantly.' : 'You have some transferable skills, but key gaps exist.',
            tooltip: 'Cosine Similarity: Measures semantic vector distance between your experience and the target node centroid.',
            trend: marketFitPercent !== null ? '+0.05' : '--',
            icon: Target,
            color: 'from-emerald-500 to-teal-500',
            bgColor: 'bg-emerald-500/10',
            textColor: 'text-emerald-400'
        },
        {
            label: 'Growth Velocity',
            rawValue: safeGrowth,
            advancedValue: safeGrowth !== null ? `Normalized: ${safeGrowth.toFixed(2)}` : '0.00',
            normalValue: safeGrowth === null ? 'Pending...' : safeGrowth >= 65 ? '🚀 Fast Growth Potential' : safeGrowth >= 40 ? '📈 Steady Growth' : '🐌 Slow Growth',
            normalDescription: safeGrowth === null ? 'Upload a resume to analyze.' : safeGrowth >= 65 ? "You are accelerating faster than average professionals in this track." : 'Growing at a standard market pace.',
            tooltip: 'Normalized Index: Projects learning rate and adjacent skill acquisition over a 36-month horizon.',
            trend: growthVelocity !== null ? '+1.2' : '--',
            icon: TrendingUp,
            color: 'from-indigo-500 to-purple-500',
            bgColor: 'bg-indigo-500/10',
            textColor: 'text-indigo-400'
        },
        {
            label: 'Automation Exposure',
            rawValue: safeRisk,
            advancedValue: safeRisk !== null ? `${safeRisk.toFixed(1)}% risk` : '0%',
            normalValue: safeRisk === null ? 'Pending...' : safeRisk <= 30 ? '🛡️ Low Risk' : safeRisk <= 60 ? '⚠️ Medium Future Risk' : '🚨 High Risk',
            normalDescription: safeRisk === null ? 'Upload a resume to analyze.' : safeRisk <= 30 ? 'Highly resilient to AI displacement.' : 'Some parts of your current role may shrink in the next 5 years. But your adaptability score reduces long-term risk.',
            tooltip: 'Risk Engine: Probability calculation of core task commoditization by generative AI models.',
            trend: automationRiskPercentage !== null ? '-5.4%' : '--',
            icon: ShieldAlert,
            color: automationRiskPercentage !== null && automationRiskPercentage > 60 ? 'from-rose-500 to-red-500' : 'from-amber-500 to-orange-500',
            bgColor: automationRiskPercentage !== null && automationRiskPercentage > 60 ? 'bg-rose-500/10' : 'bg-amber-500/10',
            textColor: automationRiskPercentage !== null && automationRiskPercentage > 60 ? 'text-rose-400' : 'text-amber-400'
        },
        {
            label: 'Career Momentum',
            rawValue: safeMomentum,
            advancedValue: safeMomentum !== null ? `Idx: ${safeMomentum.toFixed(2)} (Top 18%)` : '0.00',
            normalValue: safeMomentum === null ? 'Pending...' : safeMomentum > 1.2 ? '🔥 Strong Momentum' : safeMomentum > 0.8 ? '⚡ Moderate' : '🧊 Stagnant',
            normalDescription: safeMomentum === null ? 'Upload a resume to analyze.' : safeMomentum > 1.2 ? "You're gaining career momentum faster than average." : 'Maintaining a stable career trajectory.',
            tooltip: 'Master Index: Combined vector heuristic weighting growth speed, market fit, and risk decay.',
            trend: momentumIndex !== null ? '+High' : '--',
            icon: Activity,
            color: 'from-blue-500 to-cyan-500',
            bgColor: 'bg-blue-500/10',
            textColor: 'text-blue-400'
        }
    ];

    return (
        <div className="mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
                {metrics.map((metric, index) => (
                    <motion.div
                        key={metric.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ y: -4 }}
                        className="group relative"
                    >
                        <div className={`absolute inset-0 bg-gradient-to-r ${metric.color} opacity-0 group-hover:opacity-5 rounded-lg transition-opacity duration-500`} />

                        <div className="relative p-4 border border-zinc-800 bg-zinc-900/40 rounded-lg backdrop-blur-sm hover:border-zinc-700 transition-all h-full flex flex-col justify-between">

                            <div className="flex items-start justify-between mb-3">
                                <div className="flex items-center gap-3">
                                    <div className={`p-1.5 ${metric.bgColor} rounded-md`}>
                                        <metric.icon className={`w-3.5 h-3.5 ${metric.textColor}`} />
                                    </div>
                                    <h3 className="text-zinc-400 text-xs font-mono tracking-tight relative cursor-help group/tooltip flex items-center gap-1 border-b border-dashed border-zinc-700 pb-0.5">
                                        {metric.label}
                                        <div className="absolute bottom-full left-0 mb-3 w-56 p-3 bg-zinc-800 text-xs text-zinc-300 rounded-lg shadow-xl opacity-0 invisible group-hover/tooltip:opacity-100 group-hover/tooltip:visible transition-all z-20 pointer-events-none border border-zinc-700">
                                            {metric.tooltip}
                                            <div className="absolute -bottom-1.5 left-4 w-3 h-3 bg-zinc-800 border-b border-r border-zinc-700 rotate-45"></div>
                                        </div>
                                    </h3>
                                </div>
                                {isAdvanced && (
                                    <span className="text-[10px] font-mono px-2 py-0.5 bg-zinc-950/80 border border-zinc-800 rounded text-zinc-400">
                                        {metric.trend}
                                    </span>
                                )}
                            </div>

                            <AnimatePresence mode="wait">
                                {isAdvanced ? (
                                    <motion.div
                                        key="advanced"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="mt-2"
                                    >
                                        <div className="flex items-baseline gap-2 mb-3">
                                            <h2 className={`text-lg font-bold ${metric.textColor} font-mono tracking-tight`}>
                                                {metric.advancedValue}
                                            </h2>
                                        </div>
                                        {metric.rawValue !== null && (
                                            <div className="h-1 bg-zinc-950 rounded-full overflow-hidden border border-zinc-800/50">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${metric.label === 'Career Momentum' || metric.label === 'Growth Velocity' ? Math.min((metric.rawValue / 2) * 100, 100) : metric.rawValue}%` }}
                                                    transition={{ delay: 0.2, duration: 1 }}
                                                    className={`h-full bg-gradient-to-r ${metric.color}`}
                                                />
                                            </div>
                                        )}
                                    </motion.div>
                                ) : (
                                    <motion.div
                                        key="normal"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        transition={{ duration: 0.2 }}
                                        className="mt-1"
                                    >
                                        <h2 className={`text-md font-bold text-white mb-1.5 tracking-tight`}>
                                            {metric.normalValue}
                                        </h2>
                                        <p className="text-[11px] text-zinc-500 leading-relaxed min-h-[34px]">
                                            {metric.normalDescription}
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
