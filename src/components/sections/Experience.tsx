import { motion } from 'framer-motion';
import { staggerContainer, fadeIn } from '../../utils/animations';
import { FiBriefcase } from 'react-icons/fi';

const experiences = [
  {
    title: 'Full Stack Developer',
    company: 'Evvotechnology',
    period: 'Nov 2025 – Present',
    responsibilities: [
      'Developed responsive web applications.',
      'Built REST APIs.',
      'Integrated MySQL database.',
      'Implemented JWT Authentication.',
      'Used React + TypeScript.',
      'Collaborated using Git and Agile.'
    ]
  },
  {
    title: 'Python Developer Intern',
    company: 'Tamil Info Technology',
    period: 'Apr 2025 – May 2025',
    responsibilities: [
      'Assisted in developing Python scripts for automation.',
      'Participated in code reviews and team meetings.',
      'Learned and applied best practices in software development.'
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-gray-50 dark:bg-dark relative">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">Experience</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="relative border-l-2 border-primary/30 ml-4 md:ml-0"
        >
          {experiences.map((exp, idx) => (
            <motion.div key={idx} variants={fadeIn} className="mb-12 relative pl-8 md:pl-12">
              <div className="absolute -left-[11px] top-1 w-5 h-5 bg-primary rounded-full border-4 border-white dark:border-dark shadow-sm flex items-center justify-center">
                <FiBriefcase className="w-3 h-3 text-white hidden" />
              </div>
              
              <div className="glass p-8 rounded-2xl hover:-translate-y-1 transition-transform duration-300">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{exp.title}</h3>
                    <h4 className="text-lg font-medium text-primary">{exp.company}</h4>
                  </div>
                  <span className="inline-block px-3 py-1 mt-2 md:mt-0 bg-primary/10 text-primary dark:text-blue-400 rounded-full text-sm font-medium">
                    {exp.period}
                  </span>
                </div>
                
                <ul className="space-y-2 mt-4">
                  {exp.responsibilities.map((resp, i) => (
                    <li key={i} className="text-gray-600 dark:text-gray-300 flex items-start gap-2">
                      <span className="text-secondary mt-1.5 min-w-[6px] h-1.5 rounded-full bg-secondary block" />
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
