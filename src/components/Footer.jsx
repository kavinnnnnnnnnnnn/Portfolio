import React from 'react'
import { Github, Linkedin, Mail, Heart } from 'lucide-react'

const Footer = () => {
    return (
        <footer className="py-12 bg-primary border-t border-white/5 relative bg-grid">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <div className="text-2xl font-black font-heading mb-2">
                            SRI<span className="text-secondary">RAM</span>.
                        </div>
                        <p className="text-sm text-white/40 font-body">
                            AI & Full Stack Developer — Tenkasi, Tamil Nadu
                        </p>
                    </div>

                    <div className="flex gap-6">
                        <a href="https://github.com/kavinnnnnnnnnnnn" target="_blank" className="text-white/40 hover:text-accent transition-colors"><Github size={20} /></a>
                        <a href="https://www.linkedin.com/in/sri-ram-37b112300/" target="_blank" className="text-white/40 hover:text-secondary transition-colors"><Linkedin size={20} /></a>
                        <a href="mailto:sriramponraj4057@gmail.com" className="text-white/40 hover:text-accent transition-colors"><Mail size={20} /></a>
                    </div>

                    <div className="text-center md:text-right">
                        <p className="text-xs text-white/20 font-heading uppercase tracking-widest flex items-center justify-center md:justify-end gap-2">
                            Made with <Heart size={10} className="text-secondary fill-secondary" /> 2026
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
