import React from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react'

const Contact = () => {
    const contactInfo = [
        {
            icon: <Mail className="text-secondary" />,
            label: "Email",
            value: "sriramponraj4057@gmail.com",
            link: "mailto:sriramponraj4057@gmail.com"
        },
        {
            icon: <Phone className="text-accent" />,
            label: "Phone",
            value: "+91 75400 14057",
            link: "tel:7540014057"
        },
        {
            icon: <MapPin className="text-secondary" />,
            label: "Location",
            value: "Tenkasi, Tamil Nadu",
            link: "#"
        }
    ]

    const socials = [
        { icon: <Linkedin />, name: "LinkedIn", link: "https://www.linkedin.com/in/sri-ram-37b112300/" },
        { icon: <Github />, name: "GitHub", link: "https://github.com/kavinnnnnnnnnnnn" }
    ]

    return (
        <section id="contact" className="py-24 bg-primary relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-black font-heading mb-4 uppercase tracking-tighter">
                        Get In <span className="text-accent">Touch</span>
                    </h2>
                    <div className="w-20 h-1 bg-secondary mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {contactInfo.map((info, idx) => (
                        <motion.a
                            key={idx}
                            href={info.link}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                            className="glass-card flex flex-col items-center text-center group"
                        >
                            <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:shadow-glow-purple transition-shadow">
                                {info.icon}
                            </div>
                            <h4 className="text-xs font-heading text-white/40 uppercase tracking-widest mb-2">{info.label}</h4>
                            <p className="text-sm font-medium font-body truncate w-full">{info.value}</p>
                        </motion.a>
                    ))}
                </div>

                <div className="mt-20 flex flex-col items-center">
                    <h3 className="text-lg font-heading mb-8 text-white/90">Find me on</h3>
                    <div className="flex gap-6">
                        {socials.map((social, idx) => (
                            <motion.a
                                key={idx}
                                href={social.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ y: -5, color: '#00F5FF' }}
                                className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:border-accent hover:shadow-glow-cyan transition-all"
                            >
                                {social.icon}
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Contact
