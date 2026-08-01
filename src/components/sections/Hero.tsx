import { motion } from 'framer-motion';
import { FiDownload, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { fadeIn, slideInLeft, scaleUp } from '../../utils/animations';
import avatar3D from '../../assets/girl.png';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Background blobs */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob" />
      <div className="absolute top-40 -right-20 w-72 h-72 bg-secondary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-20 left-40 w-72 h-72 bg-purple-300/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-4000" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 grid md:grid-cols-2 gap-12 items-center">
        
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.2 }
            }
          }}
          className="text-left"
        >
          <motion.div variants={slideInLeft} className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary dark:text-blue-400 font-medium text-sm mb-6">
            Welcome to my portfolio
          </motion.div>
          
          <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-4">
            Hi, I'm <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
              Praveena J
            </span>
          </motion.h1>
          
          <motion.h2 variants={fadeIn} className="text-2xl md:text-3xl font-medium text-gray-600 dark:text-gray-300 mb-6">
            Full Stack Developer
          </motion.h2>
          
          <motion.p variants={fadeIn} className="text-gray-500 dark:text-gray-400 text-lg mb-8 max-w-lg">
            React.js | TypeScript | Node.js | Express.js | MySQL
          </motion.p>
          
          <motion.div variants={fadeIn} className="flex flex-wrap gap-4 items-center">
            <a href="/resume.pdf" download className="btn-primary flex items-center gap-2">
              <FiDownload /> Download Resume
            </a>
            <a href="#contact" className="btn-secondary flex items-center gap-2">
              <FiMail /> Hire Me
            </a>
          </motion.div>

          <motion.div variants={fadeIn} className="flex gap-4 mt-8">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-primary dark:hover:text-primary transition-colors">
              <FiGithub className="w-6 h-6" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-primary dark:hover:text-primary transition-colors">
              <FiLinkedin className="w-6 h-6" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div 
          initial="hidden"
          animate="visible"
          variants={scaleUp}
          className="relative flex justify-center items-center"
        >
          <div className="relative w-72 h-72 md:w-96 md:h-96">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-[2rem] rotate-6 opacity-20 dark:opacity-40 animate-pulse" />
            <div className="absolute inset-0 bg-white dark:bg-dark-card rounded-[2rem] -rotate-3 transition-transform hover:rotate-0 duration-300 shadow-2xl border border-gray-100 dark:border-gray-800 overflow-hidden">
              <img 
                src={avatar3D} 
                alt="Praveena J - 3D Avatar" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
