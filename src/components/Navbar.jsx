import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { User } from 'lucide-react'
import profileImg from '../assets/1752158442136.jpeg'

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50)
        }
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navItems = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Projects', href: '#projects' },
        { name: 'Blogs', href: '#github' },
    ]

    return (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] w-full max-w-2xl px-6">
            <motion.nav
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className={`flex items-center justify-between p-2 rounded-full border border-white/10 backdrop-blur-xl transition-all duration-500
                    ${scrolled ? 'bg-black/40 shadow-glow-purple' : 'bg-white/5'}`}
            >
                {/* User Avatar */}
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center border border-white/10 ml-1">
                    <img
                        src={profileImg}
                        alt="Sri Ram"
                        className="w-full h-full rounded-full object-cover"
                    />
                </div>

                {/* Nav Items */}
                <div className="flex gap-1 md:gap-6">
                    {navItems.map((item) => (
                        <a
                            key={item.name}
                            href={item.href}
                            className="text-white/60 hover:text-white px-3 py-2 text-sm font-medium transition-all hover:scale-105"
                        >
                            {item.name}
                        </a>
                    ))}
                </div>

                {/* Contact Button */}
                <a
                    href="#contact"
                    className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-accent hover:shadow-glow-cyan transition-all"
                >
                    Contact
                </a>
            </motion.nav>
        </div>
    )
}

export default Navbar
