import React from 'react'
import { motion } from 'framer-motion'
import { Code2, Database, Brain, BarChart3, Terminal } from 'lucide-react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'

const skills = [
    {
        category: "Technical Skills",
        items: [
            { name: "Full Stack Development", icon: <Code2 size={24} />, progress: 90, color: '#6C63FF' },
            { name: "Database Management", icon: <Database size={24} />, progress: 85, color: '#00F5FF' },
            { name: "Machine Learning & AI", icon: <Brain size={24} />, progress: 80, color: '#6C63FF' },
            { name: "Data Visualization", icon: <BarChart3 size={24} />, progress: 75, color: '#00F5FF' },
            { name: "Version Control", icon: <Terminal size={24} />, progress: 95, color: '#6C63FF' }
        ]
    }
]

const technologies = [
    "HTML", "CSS", "JavaScript", "React", "Node.js", "Express.js",
    "MySQL", "GitHub", "Figma", "Canva", "Docker", "Google Colab",
    "Streamlit", "Meta Ads Manager"
]

const CircularSkill = ({ skill }) => {
    const data = [
        { name: 'Progress', value: skill.progress },
        { name: 'Remaining', value: 100 - skill.progress }
    ];

    return (
        <div className="flex flex-col items-center">
            <div className="w-32 h-32 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            innerRadius={35}
                            outerRadius={50}
                            paddingAngle={5}
                            dataKey="value"
                            startAngle={90}
                            endAngle={450}
                        >
                            <Cell fill={skill.color} />
                            <Cell fill="rgba(255,255,255,0.05)" />
                        </Pie>
                        <Tooltip content={() => null} />
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-black font-heading">{skill.progress}%</span>
                </div>
            </div>
            <span className="text-xs font-bold uppercase tracking-widest mt-4 text-white/60 text-center">{skill.name}</span>
        </div>
    );
};

const Skills = () => {
    return (
        <section id="skills" className="py-24 bg-primary relative bg-grid">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-heading mb-4 uppercase tracking-tighter">
                        My <span className="text-accent">Expertise</span>
                    </h2>
                    <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
                </motion.div>

                {/* Circular Charts */}
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-20">
                    {skills[0].items.map((skill, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                        >
                            <CircularSkill skill={skill} />
                        </motion.div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12 border-t border-white/5">
                    <div>
                        <h3 className="text-xl font-heading mb-8 text-white/90 flex items-center gap-3">
                            <span className="w-8 h-[1px] bg-accent"></span>
                            Language Proficiency
                        </h3>
                        <div className="space-y-8">
                            {[
                                { name: "Python (AI & ML)", progress: 85 },
                                { name: "JavaScript", progress: 90 },
                                { name: "SQL", progress: 85 }
                            ].map((skill, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className="group"
                                >
                                    <div className="flex justify-between items-center mb-2 text-sm">
                                        <span className="font-medium">{skill.name}</span>
                                        <span className="text-secondary font-bold font-heading">{skill.progress}%</span>
                                    </div>
                                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${skill.progress}%` }}
                                            viewport={{ once: true }}
                                            transition={{ duration: 1, ease: "easeOut" }}
                                            className="h-full bg-accent shadow-glow-cyan"
                                        ></motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-heading mb-8 text-white/90 flex items-center gap-3">
                            <span className="w-8 h-[1px] bg-secondary"></span>
                            Tools & Technologies
                        </h3>
                        <div className="flex flex-wrap gap-3">
                            {technologies.map((tech, idx) => (
                                <motion.span
                                    key={idx}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -3, backgroundColor: 'rgba(108, 99, 255, 0.1)', borderColor: '#6C63FF' }}
                                    className="px-5 py-2 rounded-xl border border-white/10 bg-white/5 text-[11px] font-bold uppercase tracking-widest transition-all cursor-default text-white/60 hover:text-white"
                                >
                                    {tech}
                                </motion.span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Skills
