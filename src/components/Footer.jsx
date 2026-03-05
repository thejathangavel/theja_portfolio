import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-primary pt-12 pb-8 border-t border-gray-100">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-center space-y-4">
                    <h2 className="text-2xl font-bold font-poppins text-white tracking-widest">
                        THEJAA SHREE
                    </h2>

                    <div className="flex gap-6 mt-4">
                        <a href="https://www.linkedin.com/in/thejaa-s-564b08257/" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent transition-colors">
                            LinkedIn
                        </a>
                        <a href="https://github.com/thejathangavel" target="_blank" rel="noopener noreferrer" className="text-white hover:text-accent transition-colors">
                            GitHub
                        </a>
                        <a href="mailto:thejathangavel05@gmail.com" className="text-white hover:text-accent transition-colors">
                            Email
                        </a>
                    </div>

                    <div className="border-t border-gray-700/50 w-full max-w-md mt-6 pt-6 text-center">
                        <p className="text-secondary flex items-center justify-center gap-1.5 font-medium text-sm">
                            Designed & Built with <Heart size={14} className="text-red-500 fill-current" /> by Thejaa Shree K T
                        </p>
                        <p className="text-secondary/60 text-xs mt-2">
                            © {new Date().getFullYear()} All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
