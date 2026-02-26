'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Download, RefreshCw, Share2, MoreHorizontal } from 'lucide-react';

export default function QuickActions() {
    const actions = [
        { href: '/dna', icon: Download, label: 'Export DNA', color: 'from-indigo-500 to-indigo-600' },
        { href: '/pivot', icon: RefreshCw, label: 'Simulate Pivot', color: 'from-emerald-500 to-teal-500' },
        { href: '#', icon: Share2, label: 'Share', color: 'from-purple-500 to-pink-500' },
    ];

    return (
        <div className="flex items-center gap-2">
            {actions.map((action, index) => (
                <motion.div
                    key={action.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                >
                    <Link
                        href={action.href}
                        className="group relative p-2.5 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all flex items-center gap-2"
                    >
                        <div className={`absolute inset-0 bg-gradient-to-r ${action.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity`} />
                        <action.icon className={`w-4 h-4 text-zinc-400 group-hover:text-${action.color.split('-')[1]}-400 transition-colors`} />
                        <span className="hidden sm:inline text-sm font-medium text-zinc-300 group-hover:text-white transition-colors">
                            {action.label}
                        </span>
                    </Link>
                </motion.div>
            ))}

            <motion.button
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="p-2.5 bg-zinc-900/80 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 rounded-xl transition-all"
            >
                <MoreHorizontal className="w-4 h-4 text-zinc-400" />
            </motion.button>
        </div>
    );
}
