import { motion } from 'framer-motion';
import { staggerContainer, scaleUp } from '../../utils/animations';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'AI Smart Finance Tracker',
    tech: 'React + Node + Express + MySQL',
    description: 'A comprehensive finance tracker with expense tracking, AI insights, interactive dashboard, reports, and authentication.',
    github: '#',
    demo: '#'
  },
  {
    title: 'AI Resume Builder & ATS Checker',
    tech: 'React + TypeScript',
    description: 'An AI-powered tool to build resumes and check them against ATS systems for better job application success rates.',
    github: '#',
    demo: '#'
  },
  {
    title: 'Hospital Management System',
    tech: 'MERN Stack',
    description: 'A complete management system for hospitals to track patients, appointments, and medical records efficiently.',
    github: '#',
    demo: '#'
  },
  {
    title: 'Hotel Booking System',
    tech: 'React + Node + MongoDB',
    description: 'A platform for booking hotel rooms with real-time availability and payment integration.',
    github: '#',
    demo: '#'
  },
  {
    title: 'Ticket Management System',
    tech: 'React + Express + MySQL',
    description: 'A helpdesk ticketing system for managing customer support requests and tracking issue resolution.',
    github: '#',
    demo: '#'
  },
  {
    title: 'Employee Management System',
    tech: 'React + Node',
    description: 'An internal tool for managing employee records, attendance, and payroll administration.',
    github: '#',
    demo: '#'
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Featured Projects</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              variants={scaleUp}
              whileHover={{ y: -10 }}
              className="group relative rounded-3xl p-[1px] bg-gradient-to-b from-gray-200 to-transparent dark:from-gray-800 dark:to-transparent hover:from-primary hover:to-secondary transition-all duration-500 overflow-hidden"
            >
              <div className="glass w-full h-full rounded-[23px] p-6 flex flex-col">
                <div className="h-48 w-full bg-gray-100 dark:bg-gray-800 rounded-xl mb-6 overflow-hidden flex items-center justify-center relative">
                  <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-secondary/20 mix-blend-overlay group-hover:opacity-100 opacity-50 transition-opacity" />
                  <span className="text-gray-400 dark:text-gray-600 font-medium tracking-widest text-sm uppercase">Project Preview</span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                <p className="text-primary text-sm font-semibold mb-4">{project.tech}</p>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-8 flex-grow">{project.description}</p>
                
                <div className="flex gap-4 mt-auto pt-4 border-t border-gray-100 dark:border-gray-800">
                  <a href={project.github} className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-gray-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm font-medium">
                    <FiGithub /> GitHub
                  </a>
                  <a href={project.demo} className="flex-1 flex items-center justify-center gap-2 py-2 px-4 rounded-xl bg-primary text-white hover:bg-primary/90 transition-colors shadow-lg shadow-primary/25 text-sm font-medium">
                    <FiExternalLink /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
