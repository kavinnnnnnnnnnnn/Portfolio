import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Code, GitBranch, Star, Activity } from 'lucide-react';

const GitHubStats = () => {
    const [stats, setStats] = useState({
        repos: 14,
        languages: ["JavaScript", "Python", "SQL", "HTML", "CSS"],
        contributions: "400+",
        stars: 12
    });

    // In a real app, you would fetch from GitHub API
    // useEffect(() => { ... fetch('https://api.github.com/users/kavinnnnnnnnnnnn') }, [])

    const statCards = [
        { label: "Repositories", value: stats.repos, icon: <GitBranch className="text-accent" />, color: "border-accent/20" },
        { label: "Total Contributions", value: stats.contributions, icon: <Activity className="text-secondary" />, color: "border-secondary/20" },
        { label: "GitHub Stars", value: stats.stars, icon: <Star className="text-accent" />, color: "border-accent/20" },
        { label: "Top Languages", value: stats.languages.length, icon: <Code className="text-secondary" />, color: "border-secondary/20" }
    ];

    return (
        <section id="github" className="py-24 bg-primary relative bg-grid">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-heading mb-4 uppercase tracking-tighter">
                        GitHub <span className="text-accent">Activity</span>
                    </h2>
                    <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {statCards.map((stat, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -5, borderColor: 'rgba(255,255,255,0.2)' }}
                            className={`glass-card p-8 border-2 ${stat.color} flex flex-col items-center text-center group`}
                        >
                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                                {stat.icon}
                            </div>
                            <h3 className="text-3xl font-black font-heading mb-2">{stat.value}</h3>
                            <p className="text-xs text-white/40 uppercase tracking-widest font-bold">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Contribution simulation */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-12 glass-card p-6 overflow-hidden relative group"
                >
                    <div className="flex justify-between items-center mb-8">
                        <div className="flex items-center gap-3">
                            <Github className="text-white/40" />
                            <span className="text-sm font-heading tracking-widest uppercase">Coding Proficiency</span>
                        </div>
                        <div className="flex gap-1">
                            {[...Array(7)].map((_, i) => (
                                <div key={i} className={`w-3 h-3 rounded-sm ${i > 4 ? 'bg-accent' : 'bg-accent/20'}`}></div>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {stats.languages.map((lang, i) => (
                            <span key={i} className="px-4 py-1.5 rounded-full bg-secondary/10 border border-secondary/30 text-xs font-bold text-secondary">
                                {lang}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default GitHubStats;
