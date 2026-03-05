import React from 'react';
import { motion } from 'framer-motion';
import { aboutData } from '../data';
import { User, Code2, Cpu } from 'lucide-react';

const About = () => {
    return (
        <section id="about-me" className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-4">About Me</h2>
                    <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="bg-soft-grey/50 rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100"
                >
                    <div className="flex flex-col md:flex-row gap-8 items-center">
                        <div className="flex-1 text-lg text-secondary leading-relaxed space-y-4 font-medium text-justify">
                            {aboutData.summary}
                        </div>

                        <div className="flex flex-col gap-4 w-full md:w-48">
                            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                <div className="bg-pastel-blue/30 p-2 rounded-lg text-primary"><Code2 size={24} /></div>
                                <span className="font-semibold text-primary">Backend</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                <div className="bg-soft-lavender/50 p-2 rounded-lg text-accent"><Cpu size={24} /></div>
                                <span className="font-semibold text-primary">AI & ML</span>
                            </div>
                            <div className="flex items-center gap-3 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                                <div className="bg-green-100 p-2 rounded-lg text-green-700"><User size={24} /></div>
                                <span className="font-semibold text-primary">Problem Solver</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
