'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, X } from 'lucide-react';

export default function DashboardOnboarding() {
    const [isVisible, setIsVisible] = useState(false);
    const [step, setStep] = useState(1);

    useEffect(() => {
        const hasSeen = localStorage.getItem('applysense_onboarding_seen');
        if (!hasSeen) {
            // Small delay to let the dashboard render first
            setTimeout(() => setIsVisible(true), 1500);
        }
    }, []);

    const dismiss = () => {
        setIsVisible(false);
        localStorage.setItem('applysense_onboarding_seen', 'true');
    };

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
        else dismiss();
    };

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="fixed bottom-8 right-8 z-50 w-80 bg-zinc-900 border border-zinc-700/80 rounded-2xl shadow-2xl p-5 backdrop-blur-md"
            >
                <div className="flex items-center justify-between mb-3 border-b border-zinc-800/50 pb-3">
                    <h4 className="flex items-center gap-2 text-sm font-bold text-white tracking-tight">
                        <Sparkles className="w-4 h-4 text-emerald-400" />
                        Welcome to ApplySense
                    </h4>
                    <button onClick={dismiss} className="text-zinc-500 hover:text-zinc-300 transition-colors">
                        <X className="w-4 h-4" />
                    </button>
                </div>

                <div className="min-h-[70px]">
                    {step === 1 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-zinc-400 leading-relaxed">
                            <strong className="text-indigo-400">1. Your Action Plan.</strong> Up top is your Career Health Ring and your immediate weekly focus. Complete these to build momentum.
                        </motion.div>
                    )}
                    {step === 2 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-zinc-400 leading-relaxed">
                            <strong className="text-emerald-400">2. Market Trends.</strong> Below is your application strategy and skill depth. Expand the sections to see exactly <em className="text-zinc-300">why</em> the AI recommended them.
                        </motion.div>
                    )}
                    {step === 3 && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-sm text-zinc-400 leading-relaxed">
                            <strong className="text-amber-400">3. Engineer Mode.</strong> Need to see the raw vector math and Node JSON? Toggle the Engineer switch at the very top of the dashboard.
                        </motion.div>
                    )}
                </div>

                <div className="flex items-center justify-between mt-6">
                    <div className="flex items-center gap-1.5">
                        {[1, 2, 3].map(s => (
                            <div key={s} className={`w-2 h-2 rounded-full transition-colors ${s === step ? 'bg-indigo-500' : 'bg-zinc-800'}`} />
                        ))}
                    </div>
                    <button
                        onClick={nextStep}
                        className="flex items-center gap-2 px-4 py-1.5 bg-zinc-100 hover:bg-white text-zinc-950 text-xs font-bold rounded-lg transition-colors"
                    >
                        {step === 3 ? 'Got it' : 'Next'}
                        {step < 3 && <ArrowRight className="w-3.5 h-3.5" />}
                    </button>
                </div>
            </motion.div>
        </AnimatePresence>
    );
}
