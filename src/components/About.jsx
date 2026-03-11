import React from 'react'
import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Sparkles } from 'lucide-react'

const About = () => {
    return (
        <section id="about" className="py-24 bg-primary relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-secondary/5 rounded-full blur-[80px]"></div>

            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-heading mb-4 uppercase tracking-tighter">
                        About <span className="text-secondary">Me</span>
                    </h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="glass-card relative overflow-hidden group"
                    >
                        <div className="absolute top-0 left-0 w-2 h-full bg-secondary"></div>

                        <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                            <div className="flex-1 space-y-6">
                                <div className="flex items-center gap-2 text-accent">
                                    <Sparkles size={20} />
                                    <span className="text-sm font-bold uppercase tracking-widest font-heading">The Vision</span>
                                </div>

                                <p className="text-lg text-white/80 leading-relaxed font-body">
                                    Motivated Computer Science graduate with a strong interest in Artificial Intelligence, emerging technologies, and web development. Experienced in developing AI-driven applications and user-centered UI/UX designs, with strong leadership, teamwork, and communication skills.
                                </p>

                                <p className="text-lg text-white/80 leading-relaxed font-body">
                                    Passionate about continuous learning, innovation, and building scalable digital solutions that create real-world impact.
                                </p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 text-sm text-white/60">
                                    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                                        <MapPin size={18} className="text-accent" />
                                        <span>Tenkasi, Tamil Nadu</span>
                                    </div>
                                    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5">
                                        <GraduationCap size={18} className="text-secondary" />
                                        <span>Computer Science Graduate</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}

export default About
