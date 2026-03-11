import React from 'react'
import { motion } from 'framer-motion'
import { Award, Trophy, Star } from 'lucide-react'

const achievements = [
    {
        title: "2nd Prize in Paper Presentation",
        org: "Hindustan College of Engineering and Technology",
        icon: <Award className="text-accent" />,
        date: "2024"
    },
    {
        title: "3rd Place in Ideathon",
        org: "Sri Ramakrishna Engineering College",
        icon: <Trophy className="text-secondary" />,
        date: "2023"
    },
    {
        title: "Best Performer",
        org: "Zonal Level Volleyball Tournament",
        icon: <Star className="text-accent" />,
        date: "2022"
    }
]

const Achievements = () => {
    return (
        <section id="achievements" className="py-24 bg-primary relative bg-grid">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-heading mb-4 uppercase tracking-tighter">
                        Key <span className="text-secondary">Achievements</span>
                    </h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="max-w-4xl mx-auto space-y-8">
                    {achievements.map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                            className="glass-card flex flex-col md:flex-row gap-6 items-center hover:border-secondary/50 transition-colors"
                        >
                            <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 shadow-glow-purple border border-white/10">
                                {item.icon}
                            </div>

                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-xl font-heading mb-1">{item.title}</h3>
                                <p className="text-white/60 font-body">{item.org}</p>
                            </div>

                            <div className="text-secondary font-black font-heading text-2xl opacity-20">
                                {item.date}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Achievements
