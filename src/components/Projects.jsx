import React from 'react';
import { motion } from 'framer-motion';
import { projectData } from '../data';
import { ExternalLink, Code2 } from 'lucide-react';

const Projects = () => {
    return (
        <section id="projects" className="py-20 bg-soft-grey/30">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-4">Featured Projects</h2>
                    <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projectData.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 flex flex-col h-full group"
                        >
                            <div className="flex justify-between items-start mb-6">
                                <div className="bg-soft-lavender p-3 rounded-xl text-accent group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                    <Code2 size={24} />
                                </div>
                                <span className="text-sm font-medium px-3 py-1 bg-soft-grey text-secondary rounded-full">
                                    {project.duration}
                                </span>
                            </div>

                            <h3 className="text-2xl font-bold font-poppins text-primary mb-4 group-hover:text-accent transition-colors duration-300">
                                {project.title}
                            </h3>

                            <div className="flex-grow space-y-3 mb-6">
                                {project.description.map((desc, i) => (
                                    <div key={i} className="flex items-start gap-3">
                                        <div className="w-1.5 h-1.5 rounded-full bg-accent/60 mt-2 shrink-0"></div>
                                        <p className="text-secondary leading-relaxed">{desc}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-6 border-t border-gray-100 mt-auto flex justify-end">
                                <button className="flex items-center gap-2 text-accent font-medium hover:text-primary transition-colors">
                                    View Details <ExternalLink size={16} />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
