import { motion } from 'framer-motion';
import { fadeIn } from '../../utils/animations';

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50 dark:bg-dark relative">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeIn}
          className="glass rounded-3xl p-8 md:p-12 text-center shadow-xl relative overflow-hidden"
        >
          {/* Decorative element */}
          <div className="absolute -top-24 -right-24 w-48 h-48 bg-secondary/10 rounded-full blur-3xl" />
          
          <p className="text-lg md:text-xl text-gray-700 dark:text-gray-300 leading-relaxed relative z-10">
            I'm a Full Stack Developer with <span className="font-semibold text-primary">1+ year of experience</span> building scalable web applications using <span className="font-semibold text-gray-900 dark:text-white">React.js, TypeScript, Node.js, Express.js, and MySQL</span>. I enjoy solving real-world problems and creating clean, user-friendly interfaces that deliver exceptional digital experiences.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
