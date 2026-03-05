import { motion } from 'framer-motion';

const SectionWrapper = ({ id, children, className = "" }) => {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={`py-20 md:py-28 ${className}`}
        >
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
            </div>
        </motion.section>
    );
};

export default SectionWrapper;
