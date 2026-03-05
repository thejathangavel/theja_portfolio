import React from 'react';
import { motion } from 'framer-motion';
import { contactData } from '../data';
import { Mail, Phone, Linkedin, Github, Send } from 'lucide-react';

const Contact = () => {
    return (
        <section id="contact" className="py-20 bg-white">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-4xl font-poppins font-bold text-primary mb-4">Get In Touch</h2>
                    <div className="w-16 h-1 bg-accent mx-auto rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5 }}
                        className="space-y-8"
                    >
                        <div className="bg-soft-grey/30 rounded-2xl p-8 shadow-sm border border-gray-100">
                            <h3 className="text-2xl font-bold font-poppins text-primary mb-6">Let's Connect</h3>
                            <p className="text-secondary font-medium leading-relaxed mb-8">
                                I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
                            </p>

                            <div className="space-y-6">
                                <a href={`mailto:${contactData.email}`} className="flex items-center gap-4 text-secondary hover:text-accent transition-colors">
                                    <div className="bg-soft-lavender p-3 rounded-full text-accent shadow-sm">
                                        <Mail size={20} />
                                    </div>
                                    <span className="font-medium text-lg">{contactData.email}</span>
                                </a>

                                <a href={`tel:${contactData.phone}`} className="flex items-center gap-4 text-secondary hover:text-accent transition-colors">
                                    <div className="bg-pastel-blue/30 p-3 rounded-full text-primary shadow-sm">
                                        <Phone size={20} />
                                    </div>
                                    <span className="font-medium text-lg">{contactData.phone}</span>
                                </a>

                                <a href={contactData.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-secondary hover:text-accent transition-colors">
                                    <div className="bg-soft-lavender p-3 rounded-full text-accent shadow-sm">
                                        <Linkedin size={20} />
                                    </div>
                                    <span className="font-medium text-lg">LinkedIn Profile</span>
                                </a>

                                <a href={contactData.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-secondary hover:text-accent transition-colors">
                                    <div className="bg-soft-grey p-3 rounded-full text-primary shadow-sm">
                                        <Github size={20} />
                                    </div>
                                    <span className="font-medium text-lg">GitHub Profile</span>
                                </a>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form UI */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
                    >
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <h3 className="text-2xl font-bold font-poppins text-primary mb-6">Send Me A Message</h3>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-secondary">Your Name</label>
                                <input
                                    type="text"
                                    placeholder="John Doe"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all bg-soft-grey/30"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-secondary">Your Email</label>
                                <input
                                    type="email"
                                    placeholder="john@example.com"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all bg-soft-grey/30"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-secondary">Message</label>
                                <textarea
                                    rows="4"
                                    placeholder="How can I help you?"
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all bg-soft-grey/30 resize-none"
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="w-full px-8 py-3.5 rounded-xl bg-accent text-white font-medium shadow-md shadow-accent/30 hover:shadow-lg hover:shadow-accent/40 transition-all flex items-center justify-center gap-2"
                            >
                                Send Message <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
