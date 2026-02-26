'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, ShieldAlert, Target, Zap, TrendingUp, Clock, Code2, Globe } from 'lucide-react';

const ROLES = [
    { id: 'swe', name: 'Software Engineer', baseFit: 83, risk: 45, velocity: 65 },
    { id: 'ai', name: 'AI Systems Engineer', baseFit: 42, risk: 15, velocity: 90 },
    { id: 'pm', name: 'Product Manager', baseFit: 61, risk: 35, velocity: 55 },
    { id: 'devops', name: 'DevOps Engineer', baseFit: 78, risk: 25, velocity: 75 }
];

export default function CareerPivotPage() {
    const { marketFitPercent, extractedSkills, growthVelocity, automationRiskPercentage } = useAppStore();

    // UI State
    const [selectedRole, setSelectedRole] = useState(ROLES[1].id);
    const [isSimulating, setIsSimulating] = useState(false);
    const [isCompareMode, setIsCompareMode] = useState(false);

    // What-If Toggles
    const [addHours, setAddHours] = useState(false);
    const [addCloudSkill, setAddCloudSkill] = useState(false);
    const [improveLeadership, setImproveLeadership] = useState(false);

    // AI Shock Scenarios
    const [macroShock, setMacroShock] = useState('none');

    // Simulation Results
    const [simResults, setSimResults] = useState<{
        y1: number, y2: number, y3: number,
        projectedVelocity: number,
        projectedRisk: number
    } | null>(null);

    // Subtle Professional Gamification Toast
    const [toast, setToast] = useState<{ message: string, value: string } | null>(null);

    const triggerToast = (message: string, value: string) => {
        setToast({ message, value });
        setTimeout(() => setToast(null), 3000);
    };

    const handleSimulate = () => {
        setIsSimulating(true);
        setSimResults(null);

        // Simulate "What-If" math logic
        setTimeout(() => {
            const role = ROLES.find(r => r.id === selectedRole) || ROLES[1];

            // Base perturbations
            let pVel = role.velocity;
            let pRisk = role.risk;
            let currentFit = role.baseFit;

            // Apply What-If modifiers (Mock logic)
            if (addHours) { pVel += 15; currentFit += 5; }
            if (addCloudSkill) { pVel += 10; currentFit += 8; pRisk -= 5; }
            if (improveLeadership) { pRisk -= 10; currentFit += 3; }

            // Apply Macro Shocks
            if (macroShock === 'ai-40') {
                if (role.id === 'swe' || role.id === 'devops') {
                    pRisk += 40; pVel -= 25; currentFit -= 15;
                } else if (role.id === 'pm') {
                    pRisk += 15; pVel -= 5;
                }
            } else if (macroShock === 'recession') {
                pVel -= 30; currentFit -= 10; pRisk += 10;
            } else if (macroShock === 'ai-boom') {
                if (role.id === 'ai') {
                    pVel += 45; currentFit += 20; pRisk -= 10;
                } else {
                    pRisk += 20; pVel -= 15;
                }
            }

            // Z-Score clamp simulated values
            pVel = Math.min(99, pVel);
            pRisk = Math.max(5, pRisk);

            setSimResults({
                y1: Math.min(99, currentFit + (pVel * 0.1)),
                y2: Math.min(99, currentFit + (pVel * 0.25)),
                y3: Math.min(99, currentFit + (pVel * 0.4)),
                projectedVelocity: Math.round(pVel),
                projectedRisk: Math.round(pRisk)
            });

            setIsSimulating(false);
        }, 1200);
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <header className="mb-12 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2 flex items-center gap-3">
                        <Target className="w-8 h-8 text-emerald-400" />
                        Dynamic Career Pivot
                    </h1>
                    <p className="text-zinc-400">Perturb your vector Z-scores live. Use the <strong className="text-indigo-400 font-medium">What-If Engine</strong> to forecast 3-year trajectories.</p>
                </div>
                <Link href="/" className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-sm font-medium rounded-lg transition-colors border border-zinc-700 text-white flex items-center gap-2">
                    ← <span className="hidden sm:inline">Back to Dashboard</span>
                </Link>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Left Column - Controls (5 spans) */}
                <div className="lg:col-span-5 bg-gradient-to-br from-zinc-900/50 to-zinc-900/30 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm h-fit">
                    <h3 className="text-lg font-semibold text-zinc-100 mb-6 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-indigo-400" />
                        Simulation Parameters
                    </h3>

                    {/* Target Market Centroid */}
                    <div className="mb-6">
                        <label className="block text-sm font-medium text-zinc-400 mb-2">Target Market Centroid</label>
                        <select
                            value={selectedRole}
                            onChange={(e) => setSelectedRole(e.target.value)}
                            className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-white focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all cursor-pointer"
                        >
                            {ROLES.map(role => (
                                <option key={role.id} value={role.id}>{role.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* What-If Engine Toggles */}
                    <div className="mb-8">
                        <label className="block text-sm font-medium text-indigo-400 mb-3 flex items-center gap-2">
                            What-If Engine
                            <span className="text-[10px] bg-indigo-500/10 border border-indigo-500/20 px-2 py-0.5 rounded-full text-indigo-300 uppercase tracking-wider">Live</span>
                        </label>
                        <div className="space-y-3">
                            {/* Toggle 1 */}
                            <label className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${addHours ? 'bg-indigo-500/10 border-indigo-500/30' : 'bg-zinc-950/50 border-zinc-800/50 hover:border-zinc-700'}`}>
                                <div className="flex items-center gap-3">
                                    <Clock className={`w-4 h-4 ${addHours ? 'text-indigo-400' : 'text-zinc-500'}`} />
                                    <span className={`text-sm font-medium ${addHours ? 'text-indigo-300' : 'text-zinc-400'}`}>+5 Hours / Week Learning</span>
                                </div>
                                <div className={`w-10 h-5 rounded-full transition-colors relative ${addHours ? 'bg-indigo-500' : 'bg-zinc-800'}`}>
                                    <input type="checkbox" className="hidden" checked={addHours} onChange={() => {
                                        setAddHours(!addHours);
                                        if (!addHours) triggerToast("Velocity Parameter Updated", "+2 Velocity");
                                    }} />
                                    <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${addHours ? 'translate-x-5' : ''}`} />
                                </div>
                            </label>

                            {/* Toggle 2 */}
                            <label className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${addCloudSkill ? 'bg-emerald-500/10 border-emerald-500/30' : 'bg-zinc-950/50 border-zinc-800/50 hover:border-zinc-700'}`}>
                                <div className="flex items-center gap-3">
                                    <Code2 className={`w-4 h-4 ${addCloudSkill ? 'text-emerald-400' : 'text-zinc-500'}`} />
                                    <span className={`text-sm font-medium ${addCloudSkill ? 'text-emerald-300' : 'text-zinc-400'}`}>Attain "Cloud Architecture" Skill</span>
                                </div>
                                <div className={`w-10 h-5 rounded-full transition-colors relative ${addCloudSkill ? 'bg-emerald-500' : 'bg-zinc-800'}`}>
                                    <input type="checkbox" className="hidden" checked={addCloudSkill} onChange={() => {
                                        setAddCloudSkill(!addCloudSkill);
                                        if (!addCloudSkill) triggerToast("Skill Node Injected", "+3 Momentum");
                                    }} />
                                    <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${addCloudSkill ? 'translate-x-5' : ''}`} />
                                </div>
                            </label>

                            {/* Toggle 3 */}
                            <label className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${improveLeadership ? 'bg-amber-500/10 border-amber-500/30' : 'bg-zinc-950/50 border-zinc-800/50 hover:border-zinc-700'}`}>
                                <div className="flex items-center gap-3">
                                    <TrendingUp className={`w-4 h-4 ${improveLeadership ? 'text-amber-400' : 'text-zinc-500'}`} />
                                    <span className={`text-sm font-medium ${improveLeadership ? 'text-amber-300' : 'text-zinc-400'}`}>Improve Leadership Exposure</span>
                                </div>
                                <div className={`w-10 h-5 rounded-full transition-colors relative ${improveLeadership ? 'bg-amber-500' : 'bg-zinc-800'}`}>
                                    <input type="checkbox" className="hidden" checked={improveLeadership} onChange={() => {
                                        setImproveLeadership(!improveLeadership);
                                        if (!improveLeadership) triggerToast("Leadership Vector Updated", "-5% Risk Exposure");
                                    }} />
                                    <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${improveLeadership ? 'translate-x-5' : ''}`} />
                                </div>
                            </label>
                        </div>
                    </div>

                    {/* Macro Shocks */}
                    <div className="mb-8 p-4 bg-zinc-950/30 rounded-xl border border-rose-500/10 hover:border-rose-500/30 transition-colors">
                        <label className="block text-sm font-medium text-rose-400 mb-3 flex items-center gap-2">
                            <Globe className="w-4 h-4" />
                            Macro Market Shocks
                            <span className="text-[10px] bg-rose-500/10 border border-rose-500/20 px-2 py-0.5 rounded-full text-rose-300 uppercase tracking-wider">Experimental</span>
                        </label>
                        <select
                            value={macroShock}
                            onChange={(e) => setMacroShock(e.target.value)}
                            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg p-3 text-zinc-300 focus:outline-none focus:border-rose-500/50 focus:ring-1 focus:ring-rose-500/50 transition-all cursor-pointer text-sm"
                        >
                            <option value="none">Normal Market Conditions (Baseline)</option>
                            <option value="ai-40">Shock: AI Automates 40% of Backend/DevOps</option>
                            <option value="recession">Shock: Global Economic Recession</option>
                            <option value="ai-boom">Shock: AI Market Cap Doubles (Hyper-Growth)</option>
                        </select>
                    </div>

                    <button
                        onClick={handleSimulate}
                        disabled={isSimulating}
                        className="w-full py-3 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-500/50 disabled:cursor-not-allowed text-white text-sm font-medium rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.2)] hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] transition-all flex justify-center items-center h-12"
                    >
                        {isSimulating ? (
                            <span className="flex items-center gap-2">
                                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                                Re-computing Trajectory...
                            </span>
                        ) : 'Run Trajectory Simulation'}
                    </button>
                </div>

                {/* Right Column - Results (7 spans) */}
                <div className="lg:col-span-7 flex flex-col gap-6 w-full">
                    {isSimulating ? (
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col items-center justify-center text-center h-full min-h-[400px]">
                            <div className="relative w-24 h-24 mb-6">
                                <div className="absolute inset-0 rounded-full border-t-2 border-indigo-500 animate-spin" />
                                <div className="absolute inset-2 rounded-full border-r-2 border-emerald-400 animate-spin animation-delay-150" />
                                <div className="absolute inset-4 rounded-full border-b-2 border-amber-400 animate-spin animation-delay-300" />
                            </div>
                            <p className="text-zinc-400 animate-pulse font-mono text-sm mb-1">Applying Z-Score Normalization...</p>
                            <p className="text-zinc-600 font-mono text-xs">Propagating vectors across 36-month horizon</p>
                        </div>
                    ) : simResults !== null ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.98 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm h-full flex flex-col"
                        >
                            <div className="flex items-center justify-between mb-6 border-b border-zinc-800 pb-4">
                                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                                    <Activity className="w-5 h-5 text-indigo-400" />
                                    Projected Market Algorithm
                                </h3>
                                <div className="flex items-center gap-2">
                                    <span className={`text-xs ${isCompareMode ? 'text-indigo-400' : 'text-zinc-500'}`}>Compare Baseline</span>
                                    <div
                                        onClick={() => setIsCompareMode(!isCompareMode)}
                                        className={`w-10 h-5 rounded-full transition-colors cursor-pointer relative ${isCompareMode ? 'bg-indigo-500' : 'bg-zinc-800'}`}
                                    >
                                        <div className={`absolute top-1 left-1 bg-white w-3 h-3 rounded-full transition-transform ${isCompareMode ? 'translate-x-5' : ''}`} />
                                    </div>
                                </div>
                            </div>

                            {/* Top row: Velocity & Risk changes */}
                            <div className={`grid ${isCompareMode ? 'grid-cols-2' : 'grid-cols-1'} gap-6 mb-8`}>
                                {/* Forecast Column */}
                                <div className="space-y-4">
                                    {isCompareMode && <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2">Simulated Trajectory</h4>}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800 border-l-2 border-l-indigo-500">
                                            <p className="text-xs text-zinc-500 mb-1">Velocity (Z-Norm)</p>
                                            <div className="flex items-baseline gap-2">
                                                <p className="text-3xl font-bold text-white">{simResults.projectedVelocity}</p>
                                                {(simResults.projectedVelocity - (growthVelocity || 0)) > 0 && (
                                                    <p className="text-xs text-emerald-400">+{Math.round(simResults.projectedVelocity - (growthVelocity || 0))} Δ</p>
                                                )}
                                            </div>
                                        </div>
                                        <div className="p-4 bg-zinc-950/50 rounded-xl border border-zinc-800 border-l-2 border-l-amber-500">
                                            <p className="text-xs text-zinc-500 mb-1">Automation Risk</p>
                                            <div className="flex items-baseline gap-2">
                                                <p className="text-3xl font-bold text-white">{simResults.projectedRisk}%</p>
                                                {(simResults.projectedRisk - (automationRiskPercentage || 0)) < 0 && (
                                                    <p className="text-xs text-emerald-400">{Math.round(simResults.projectedRisk - (automationRiskPercentage || 0))}% Drop</p>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Baseline Column */}
                                {isCompareMode && (
                                    <div className="space-y-4 opacity-60">
                                        <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">Current Baseline</h4>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="p-4 bg-zinc-950/30 rounded-xl border border-zinc-800/50">
                                                <p className="text-xs text-zinc-500 mb-1">Velocity (Z-Norm)</p>
                                                <p className="text-3xl font-bold text-zinc-400">{Math.round(growthVelocity || 0)}</p>
                                            </div>
                                            <div className="p-4 bg-zinc-950/30 rounded-xl border border-zinc-800/50">
                                                <p className="text-xs text-zinc-500 mb-1">Automation Risk</p>
                                                <p className="text-3xl font-bold text-zinc-400">{Math.round(automationRiskPercentage || 0)}%</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Year Over Year Target Alignment */}
                            <div>
                                <h4 className="text-sm font-medium text-zinc-400 mb-4">Target Role Alignment Forecast</h4>
                                <div className="space-y-4">
                                    {[
                                        { year: 'Year 1', fit: simResults.y1.toFixed(1) },
                                        { year: 'Year 2', fit: simResults.y2.toFixed(1) },
                                        { year: 'Year 3', fit: simResults.y3.toFixed(1) }
                                    ].map((metric, i) => (
                                        <div key={metric.year} className="relative">
                                            <div className="flex justify-between text-xs font-semibold text-zinc-300 mb-1">
                                                <span>{metric.year}</span>
                                                <span className={`${parseFloat(metric.fit) > 80 ? 'text-emerald-400' : 'text-indigo-400'}`}>{metric.fit}% match</span>
                                            </div>
                                            <div className="h-2 w-full bg-zinc-950 rounded-full overflow-hidden border border-zinc-800/50">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${metric.fit}%` }}
                                                    transition={{ duration: 1, delay: i * 0.2 }}
                                                    className={`h-full bg-gradient-to-r ${parseFloat(metric.fit) > 80 ? 'from-emerald-600 to-emerald-400' : 'from-indigo-600 to-indigo-400'}`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                        </motion.div>
                    ) : (
                        <div className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm flex flex-col items-center justify-center text-center h-full min-h-[400px] text-zinc-500">
                            <Activity className="w-16 h-16 mx-auto opacity-20 mb-4" />
                            <p>Configure What-If parameters and run simulation.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Subtle Gamification Toast */}
            <AnimatePresence>
                {toast && (
                    <motion.div
                        initial={{ opacity: 0, y: 50, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        className="fixed bottom-8 right-8 bg-zinc-900 border border-zinc-700 px-5 py-3 rounded-xl shadow-2xl flex items-center gap-4 z-50 backdrop-blur-md"
                    >
                        <span className="text-zinc-300 font-medium text-sm">{toast.message}</span>
                        <span className="bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded text-xs font-bold tracking-wider uppercase border border-emerald-500/20">
                            {toast.value}
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
