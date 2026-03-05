import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '../data';
import { CheckCircle2 } from 'lucide-react';

const Skills = () => {
    return (
        <section id="skills" className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-4">Technical & Soft Skills</h2>
                    <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {skillsData.map((skillGroup, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-soft-grey/30 rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                        >
                            <h3 className="text-2xl font-bold font-poppins text-primary mb-8 border-b border-gray-200 pb-4 inline-block pr-12">
                                {skillGroup.category}
                            </h3>

                            <div className="space-y-4">
                                {skillGroup.items.map((skill, i) => (
                                    <div key={i} className="flex items-start gap-3 p-3 bg-white rounded-xl shadow-sm border border-gray-50 hover:-translate-y-0.5 transition-transform duration-300">
                                        <CheckCircle2 className="text-accent shrink-0 mt-0.5" size={20} />
                                        <span className="text-secondary font-medium">{skill}</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
