import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Download, ArrowRight, Mail } from 'lucide-react';
import { heroData } from '../data';

const Hero = () => {
    return (
        <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-soft-lavender/40 via-white to-pastel-blue/30 pt-20">

            {/* Decorative background blobs */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-pastel-blue rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="absolute top-40 right-10 w-72 h-72 bg-soft-lavender rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <span className="inline-block py-1 px-3 rounded-full bg-accent/10 text-accent font-medium text-sm mb-6 tracking-wider">
                        PORTFOLIO
                    </span>
                    <h1 className="text-5xl md:text-7xl font-poppins font-bold text-primary mb-6 tracking-tight">
                        Hi, I'm <span className="text-accent">{heroData.name}</span>
                    </h1>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="text-xl md:text-2xl text-secondary font-medium mb-6"
                >
                    {heroData.tagline}
                </motion.p>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="text-base md:text-lg text-secondary/80 max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    {heroData.intro}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link
                        to="projects"
                        smooth={true}
                        duration={500}
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-accent text-white font-medium shadow-md shadow-accent/30 hover:shadow-lg hover:shadow-accent/40 transition-all flex items-center justify-center gap-2 cursor-pointer hover:-translate-y-0.5"
                    >
                        View Projects <ArrowRight size={18} />
                    </Link>
                    <a
                        href="/resume.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white text-primary border border-gray-200 font-medium shadow-sm hover:shadow-md hover:border-gray-300 transition-all flex items-center justify-center gap-2 hover:-translate-y-0.5"
                    >
                        Download Resume <Download size={18} />
                    </a>
                    <Link
                        to="contact"
                        smooth={true}
                        duration={500}
                        className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-transparent text-primary font-medium hover:bg-black/5 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                        Contact Me <Mail size={18} />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
