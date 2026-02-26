'use client';

import { motion } from 'framer-motion';
import { useAppStore } from '@/store/useAppStore';
import { Clock } from 'lucide-react';

export default function CareerTrajectoryTimeline() {
    const { momentumIndex } = useAppStore();

    if (momentumIndex === null) return null;

    const timeline = [
        { label: "Now", status: "Aligning Basics", color: "bg-zinc-600", active: true },
        { label: "1 Year", status: "Gaining Momentum", color: "bg-indigo-500", active: momentumIndex > 0.6 },
        { label: "3 Years", status: "High Defensibility", color: "bg-emerald-500", active: momentumIndex > 1.2 }
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full bg-zinc-900/40 border border-zinc-800 rounded-2xl p-6 backdrop-blur-sm mt-8"
        >
            <div className="flex items-center gap-2 mb-6">
                <Clock className="w-5 h-5 text-zinc-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">Projected Trajectory</h3>
            </div>

            <div className="relative">
                {/* Connecting Line */}
                <div className="absolute top-4 left-4 right-4 h-0.5 bg-zinc-800 -z-10" />

                <div className="flex justify-between relative z-10">
                    {timeline.map((point, i) => (
                        <div key={i} className="flex flex-col items-center gap-3 w-1/3">
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ delay: i * 0.2 }}
                                className={`w-8 h-8 rounded-full border-4 border-zinc-950 flex items-center justify-center ${point.active ? point.color : 'bg-zinc-800'}`}
                            >
                                {point.active && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
                            </motion.div>
                            <div className="text-center">
                                <span className={`text-xs font-bold block ${point.active ? 'text-zinc-200' : 'text-zinc-500'}`}>{point.label}</span>
                                <span className="text-[10px] text-zinc-500 mt-0.5 block">{point.status}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    );
}
