import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ExternalLink, Github, X, Code } from 'lucide-react'

const projects = [
    {
        id: 1,
        title: "Smart Digital Barter System",
        desc: "A web platform that enables users to exchange goods and services without money using intelligent matching and chatbot assistance.",
        tech: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
        color: "from-purple-500 to-indigo-600",
        github: "https://github.com/kavinnnnnnnnnnnn/barter-system"
    },
    {
        id: 2,
        title: "AI Fishing Detection",
        desc: "Developed an AI system to detect illegal fishing activities using vessel movement and satellite data with ML patterns.",
        tech: ["Python", "Machine Learning", "Streamlit", "Satellite Data"],
        color: "from-cyan-500 to-blue-600",
        github: "https://github.com/kavinnnnnnnnnnnn/Illegal-Fishing-using-ML"
    },
    {
        id: 3,
        title: "Intelli-Credit AI",
        desc: "AI-powered credit appraisal system automating financial ratio computation and risk assessment using OCR.",
        tech: ["Python", "OCR", "Scikit-Learn", "FastAPI"],
        color: "from-blue-500 to-purple-600",
        github: "https://github.com/kavinnnnnnnnnnnn/Ai_Credit_Decisioning_Engine"
    },
    {
        id: 4,
        title: "Expense Tracker",
        desc: "Developed an animated expense tracking application using React and Vite with interactive financial charts.",
        tech: ["React", "GSAP", "Chart.js", "Tailwind"],
        color: "from-emerald-500 to-teal-600",
        github: "https://github.com/kavinnnnnnnnnnnn/vite-project"
    },
    {
        id: 5,
        title: "Multi-Service Ticket Platform",
        desc: "Full-stack booking platform supporting movie, bus, cab, and resort reservations with secure login.",
        tech: ["React", "Express.js", "MongoDB", "Redux"],
        color: "from-orange-500 to-red-600",
        github: "https://github.com/kavinnnnnnnnnnnn/movie-ticket-booking"
    },
    {
        id: 6,
        title: "Rice Mill Logistics",
        desc: "Logistics tracking system for managing rice mill transportation loads with Google Sheets integration.",
        tech: ["Node.js", "Google Sheets API", "React", "Real-time"],
        color: "from-pink-500 to-rose-600",
        github: null
    }
]

const Projects = () => {
    const [selectedProject, setSelectedProject] = useState(null)

    return (
        <section id="projects" className="py-24 bg-primary relative overflow-hidden">
            <div className="container mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-heading mb-4 uppercase tracking-tighter">
                        Featured <span className="text-secondary">Projects</span>
                    </h2>
                    <div className="w-20 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ y: -10 }}
                            onClick={() => setSelectedProject(project)}
                            className="glass-card cursor-pointer group relative overflow-hidden h-[300px] flex flex-col justify-between"
                        >
                            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${project.color} opacity-20 blur-2xl group-hover:opacity-40 transition-opacity`}></div>

                            <div>
                                <div className="flex items-center gap-3 mb-4 text-accent">
                                    <Code size={20} />
                                    <span className="text-xs font-bold uppercase tracking-widest font-heading">Project {project.id}</span>
                                </div>
                                <h3 className="text-xl font-heading mb-3 line-clamp-2">{project.title}</h3>
                                <p className="text-sm text-white/60 line-clamp-3 font-body">{project.desc}</p>
                            </div>

                            <div className="flex flex-wrap gap-2 mt-6">
                                {project.tech.slice(0, 3).map((t, i) => (
                                    <span key={i} className="text-[10px] px-2 py-1 rounded bg-white/5 border border-white/10 text-white/40">{t}</span>
                                ))}
                                {project.tech.length > 3 && <span className="text-[10px] px-2 py-1 text-white/40">+{project.tech.length - 3}</span>}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Project Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-primary/90 backdrop-blur-xl">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="glass-card max-w-2xl w-full p-8 relative"
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
                            >
                                <X size={24} />
                            </button>

                            <div className="flex items-center gap-3 mb-6 text-accent">
                                <Code size={24} />
                                <span className="text-sm font-bold uppercase tracking-widest font-heading">Project Details</span>
                            </div>

                            <h2 className="text-3xl font-heading mb-6">{selectedProject.title}</h2>
                            <p className="text-lg text-white/70 font-body mb-8 leading-relaxed italic border-l-4 border-accent pl-6 bg-accent/5 py-4 rounded-r-xl">
                                {selectedProject.desc}
                            </p>

                            <div className="mb-8">
                                <h4 className="text-xs font-heading text-white/40 uppercase mb-4 tracking-widest">Technologies Used</h4>
                                <div className="flex flex-wrap gap-2">
                                    {selectedProject.tech.map((t, i) => (
                                        <span key={i} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm font-medium text-accent">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="flex gap-4">
                                {selectedProject.github && (
                                    <a
                                        href={selectedProject.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-primary flex items-center gap-2"
                                    >
                                        <Github size={18} />
                                        Source Code
                                    </a>
                                )}
                                <a href="#" className="btn-outline flex items-center gap-2">
                                    <ExternalLink size={18} />
                                    Live Demo
                                </a>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </section>
    )
}

export default Projects
