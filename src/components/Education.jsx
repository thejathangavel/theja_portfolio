import React from 'react';
import { motion } from 'framer-motion';
import { educationData, certificationsData, achievementsData } from '../data';
import { GraduationCap, Award, Trophy, MapPin, Calendar } from 'lucide-react';

const Education = () => {
    return (
        <section id="education" className="py-20 bg-background relative overflow-hidden">
            <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-pastel-blue/20 rounded-full filter blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-4">Education & Achievements</h2>
                    <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Education Column */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                        className="space-y-6"
                    >
                        <div className="flex items-center gap-3 mb-8">
                            <GraduationCap className="text-accent" size={32} />
                            <h3 className="text-2xl font-bold font-poppins text-primary">Academic Journey</h3>
                        </div>

                        {educationData.map((edu, index) => (
                            <div
                                key={edu.id}
                                className="relative pl-8 pb-8 border-l-2 border-soft-lavender last:pb-0"
                            >
                                <div className="absolute left-0 top-0 w-4 h-4 rounded-full bg-accent -translate-x-[9px] shadow-sm shadow-accent/50"></div>

                                <h4 className="text-xl font-bold text-primary font-poppins leading-tight">
                                    {edu.degree}
                                </h4>
                                {edu.institution !== "-" && (
                                    <p className="text-secondary font-medium mt-1 flex items-center gap-1.5">
                                        <MapPin size={16} className="text-accent" /> {edu.institution}
                                    </p>
                                )}

                                <div className="flex flex-wrap items-center gap-4 mt-3">
                                    <span className="flex items-center gap-1.5 px-3 py-1 bg-pastel-blue/30 text-primary font-medium rounded-full text-sm">
                                        <Calendar size={14} /> {edu.duration}
                                    </span>
                                    <span className="flex items-center gap-1.5 px-3 py-1 bg-soft-lavender text-accent font-medium rounded-full text-sm">
                                        {edu.score}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </motion.div>

                    {/* Certifications & Achievements Column */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-12"
                    >
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <Award className="text-accent" size={32} />
                                <h3 className="text-2xl font-bold font-poppins text-primary">Certifications</h3>
                            </div>
                            <ul className="space-y-4">
                                {certificationsData.map((cert, index) => (
                                    <li key={index} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                        <div className="bg-soft-grey p-2 rounded-lg text-primary">
                                            <Award size={20} />
                                        </div>
                                        <span className="text-secondary font-medium">{cert}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <Trophy className="text-yellow-500" size={32} />
                                <h3 className="text-2xl font-bold font-poppins text-primary">Achievements</h3>
                            </div>
                            <ul className="space-y-4">
                                {achievementsData.map((achievement, index) => (
                                    <li key={index} className="flex items-center gap-4 bg-yellow-50/50 p-4 rounded-xl shadow-sm border border-yellow-100/50 hover:shadow-md transition-shadow">
                                        <div className="bg-yellow-100 p-2 rounded-lg text-yellow-600">
                                            <Trophy size={20} />
                                        </div>
                                        <span className="text-secondary font-medium">{achievement}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Education;
