'use client';

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

import { useAppStore } from '../../store/useAppStore';

const dummyData = [
    { subject: 'System Design', A: 120, B: 110, fullMark: 150 },
    { subject: 'React/UI', A: 98, B: 130, fullMark: 150 },
    { subject: 'Node.js', A: 86, B: 130, fullMark: 150 },
    { subject: 'Vector DB', A: 99, B: 100, fullMark: 150 },
    { subject: 'ML Ops', A: 85, B: 90, fullMark: 150 },
    { subject: 'System Arch', A: 65, B: 85, fullMark: 150 },
];

export default function SkillRadar() {
    const { extractedSkills } = useAppStore();

    // Dynamically build the chart if we have AI skills, otherwise show a flat empty radar or mock
    const chartData = extractedSkills && extractedSkills.length > 0
        ? extractedSkills.slice(0, 6).map((skill) => ({
            subject: skill,
            A: Math.floor(Math.random() * 50) + 70, // Simulated score for now
            B: Math.floor(Math.random() * 50) + 70, // Simulated market baseline for now
            fullMark: 150
        }))
        : dummyData;
    return (
        <div className="w-full h-[400px] border border-zinc-800 rounded-xl bg-zinc-900/40 p-6 flex flex-col">
            <h3 className="text-zinc-100 font-medium mb-4">Skill Radar vs Market Centroid</h3>
            <div className="flex-1">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                        <PolarGrid stroke="#3f3f46" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#a1a1aa', fontSize: 12 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                        <Radar name="User DNA" dataKey="A" stroke="#818cf8" fill="#818cf8" fillOpacity={0.5} />
                        <Radar name="Market Centroid" dataKey="B" stroke="#34d399" fill="#34d399" fillOpacity={0.3} />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
            <div className="flex items-center justify-center gap-6 mt-4 text-sm text-zinc-400">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-indigo-400 opacity-50 rounded" />
                    <span>Your DNA</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-emerald-400 opacity-30 rounded" />
                    <span>Market Centroid</span>
                </div>
            </div>
        </div>
    );
}
