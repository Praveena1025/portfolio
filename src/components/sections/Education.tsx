import { motion } from 'framer-motion';
import { fadeIn } from '../../utils/animations';
import { FiBookOpen } from 'react-icons/fi';

export default function Education() {
  return (
    <section className="py-24 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="glass p-8 rounded-3xl flex items-center gap-6"
        >
          <div className="w-16 h-16 bg-gradient-to-tr from-primary to-secondary rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg">
            <FiBookOpen className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">Bachelor of Science in Information Technology</h3>
            <p className="text-gray-600 dark:text-gray-400">Example University • Graduated 2025</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
