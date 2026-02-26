'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Target, TrendingUp, ShieldAlert, Activity } from 'lucide-react';

export default function CareerHealthRing() {
    const { marketFitPercent, growthVelocity, automationRiskPercentage, momentumIndex, isAdvancedMode } = useAppStore();

    if (isAdvancedMode || marketFitPercent === null) return null;

    // Strict Normalization Pipeline (Raw -> Z-Score -> Sigmoid -> Clamp -> Display)
    const squashZScore = (z: number) => z > 5 ? z : z < -5 ? z : 1 / (1 + Math.exp(-z));

    // Scale mapping for visual rings (0-100)
    // 1. Fit is already 0-100 logically
    const safeFit = Math.min(Math.max(marketFitPercent, 0), 100);

    // 2. Growth Velocity (assume raw z-score centered around 0, sigma 1)
    const normalizedGrowth = squashZScore(growthVelocity || 0) * 100;
    const safeGrowth = Math.min(Math.max(normalizedGrowth, 0), 100);

    // 3. Automation Exposure (already 0-100) - INVERT for health score (low risk = high health)
    const safeRisk = Math.min(Math.max(automationRiskPercentage || 0, 0), 100);
    const healthRiskScore = 100 - safeRisk;

    // 4. Momentum (assuming typical 0.5 to 1.5 range, mapped to 0-100)
    const safeMomentum = Math.min(Math.max((momentumIndex || 0) * 50, 0), 100);

    const metrics = [
        { label: 'Market Alignment', value: safeFit, color: 'text-emerald-400', stroke: 'stroke-emerald-400', icon: Target },
        { label: 'Growth Velocity', value: safeGrowth, color: 'text-indigo-400', stroke: 'stroke-indigo-400', icon: TrendingUp },
        { label: 'Resilience (Automation)', value: healthRiskScore, color: 'text-amber-400', stroke: 'stroke-amber-400', icon: ShieldAlert },
        { label: 'Career Momentum', value: safeMomentum, color: 'text-rose-400', stroke: 'stroke-rose-400', icon: Activity },
    ];

    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const strokeWidth = 14;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-8 p-8 border border-zinc-800 bg-zinc-900/40 rounded-3xl backdrop-blur-sm flex flex-col md:flex-row items-center gap-12 justify-center"
        >
            {/* Radial Visualizer */}
            <div className="relative w-64 h-64 flex items-center justify-center shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                    {metrics.map((metric, i) => {
                        const offsetRatio = metric.value / 100;
                        const gap = 15; // px gap between segments
                        const dasharray = `${circumference * offsetRatio * 0.25 - gap} ${circumference}`;
                        const dashoffset = -(circumference * 0.25 * i);

                        return (
                            <g key={i}>
                                {/* Background Track */}
                                <circle
                                    cx="128"
                                    cy="128"
                                    r={radius + (i * 18)}
                                    className="stroke-zinc-800/50 fill-none"
                                    strokeWidth={strokeWidth}
                                />
                                {/* Value Track */}
                                <motion.circle
                                    initial={{ strokeDasharray: `0 ${circumference}` }}
                                    animate={{ strokeDasharray: `${circumference * (metric.value / 100)} ${circumference}` }}
                                    transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.1 }}
                                    cx="128"
                                    cy="128"
                                    r={radius + (i * 18)}
                                    className={`${metric.stroke} fill-none drop-shadow-lg`}
                                    strokeWidth={strokeWidth}
                                    strokeLinecap="round"
                                />
                            </g>
                        );
                    })}
                </svg>

                {/* Center Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                    <span className="text-zinc-500 text-xs font-medium uppercase tracking-widest mb-1">Health</span>
                    <span className="text-3xl font-black text-white">
                        {Math.round((safeFit + safeGrowth + healthRiskScore + safeMomentum) / 4)}
                    </span>
                </div>
            </div>

            {/* Legend */}
            <div className="flex flex-col gap-4 min-w-[200px]">
                {metrics.map((metric, i) => (
                    <div key={i} className="flex items-center justify-between gap-6">
                        <div className="flex items-center gap-3">
                            <metric.icon className={`w-4 h-4 ${metric.color}`} />
                            <span className="text-zinc-300 font-medium text-sm">{metric.label}</span>
                        </div>
                        <span className="text-white font-bold font-mono text-sm">{Math.round(metric.value)}</span>
                    </div>
                ))}
            </div>
        </motion.div>
    );
}
