import React, { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import Hero3D from './Hero3D'
import profileImg from '../assets/1752158442136.jpeg'

const Hero = () => {
    const heroRef = useRef(null)
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

    // Tilt Effect setup
    const x = useMotionValue(0)
    const y = useMotionValue(0)

    const mouseXSpring = useSpring(x)
    const mouseYSpring = useSpring(y)

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [10, -10])
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-10, 10])

    useEffect(() => {
        const handleMouseMove = (e) => {
            const { clientX, clientY } = e
            const { innerWidth, innerHeight } = window

            // Normalize mouse position for tilt (-0.5 to 0.5)
            x.set(clientX / innerWidth - 0.5)
            y.set(clientY / innerHeight - 0.5)

            setMousePos({ x: clientX, y: clientY })
        }

        window.addEventListener('mousemove', handleMouseMove)
        return () => window.removeEventListener('mousemove', handleMouseMove)
    }, [x, y])

    return (
        <section id="home" ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden bg-primary pt-20">
            {/* 3D Background */}
            <Hero3D />

            <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">

                {/* Left Text */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="flex-1 text-center md:text-left"
                >
                    <span className="text-white/40 font-heading text-sm uppercase tracking-[0.3em] mb-4 block">Sri Ram</span>
                    <h1 className="text-5xl lg:text-8xl font-black font-heading leading-none">
                        AI & <br />
                        <span className="glow-text-purple">FULL STACK</span>
                    </h1>
                </motion.div>

                {/* Center Image Container */}
                <motion.div
                    style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative group cursor-pointer"
                >
                    {/* Smoke/Glow Behind */}
                    <div className="smoke-glow w-[150%] h-[150%] top-[-25%] left-[-25%] z-[-1]"></div>

                    {/* Image Card */}
                    <div className="relative w-72 h-[450px] md:w-80 md:h-[500px] rounded-[2rem] overflow-hidden glass-card p-0 border-white/20 group-hover:shadow-glow-cyan transition-all duration-700">
                        <img
                            src={profileImg}
                            alt="Sri Ram P"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                        />

                        {/* Glowing border overlay on hover */}
                        <div className="absolute inset-0 border-2 border-accent/0 group-hover:border-accent/50 rounded-[2rem] transition-all duration-700"></div>
                    </div>

                    {/* Circular Floating Button */}
                    <motion.button
                        whileHover={{ scale: 1.2, rotate: 90 }}
                        className="absolute -bottom-6 -right-6 w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-glow-cyan text-primary transition-all active:scale-95 z-20"
                    >
                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </motion.button>
                </motion.div>

                {/* Right Text */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="flex-1 text-center md:text-right"
                >
                    <h2 className="text-5xl lg:text-8xl font-black font-heading leading-none mb-4">
                        DEVELOPER
                    </h2>
                    <div className="space-y-2">
                        <p className="text-xl font-heading text-white/90">Sri Ram P</p>
                        <p className="text-sm text-white/40 max-w-xs md:ml-auto">Building Intelligent Systems and Interactive Web Applications</p>
                    </div>
                </motion.div>
            </div>

            {/* Background Grid */}
            <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none"></div>
        </section>
    )
}

export default Hero
