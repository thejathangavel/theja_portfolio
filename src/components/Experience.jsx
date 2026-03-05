import React from 'react';
import { motion } from 'framer-motion';
import { internshipData } from '../data';
import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
    return (
        <section id="experience" className="py-20 bg-background relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-soft-lavender/30 rounded-full filter blur-[100px] -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-4">Internships & Experience</h2>
                    <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="space-y-8">
                    {internshipData.map((intern, index) => (
                        <motion.div
                            key={intern.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative overflow-hidden bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300"
                        >
                            {/* Subtle hover background effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-pastel-blue/0 to-pastel-blue/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                            <div className="relative z-10">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-6 border-b border-gray-100">
                                    <div className="flex items-start gap-4">
                                        <div className="bg-soft-lavender p-3 rounded-xl shadow-sm text-accent shrink-0">
                                            <Briefcase size={24} />
                                        </div>
                                        <div>
                                            <h3 className="text-xl md:text-2xl font-bold text-primary font-poppins leading-tight">
                                                {intern.role}
                                            </h3>
                                            <p className="text-lg font-medium text-accent mt-1">{intern.company}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 text-secondary font-medium shrink-0 bg-soft-grey px-4 py-2 rounded-lg self-start md:self-auto">
                                        <Calendar size={18} />
                                        <span>{intern.duration}</span>
                                    </div>
                                </div>

                                <ul className="space-y-3">
                                    {intern.points.map((point, i) => (
                                        <li key={i} className="flex items-start gap-3">
                                            <div className="w-1.5 h-1.5 rounded-full bg-accent/60 mt-2.5 shrink-0"></div>
                                            <span className="text-secondary leading-relaxed">{point}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
