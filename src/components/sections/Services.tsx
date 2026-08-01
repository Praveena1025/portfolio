import { motion } from 'framer-motion';
import { staggerContainer, slideInLeft } from '../../utils/animations';
import { FiMonitor, FiServer, FiDatabase, FiSmartphone, FiLayout, FiCode } from 'react-icons/fi';

const services = [
  { title: 'Frontend Development', icon: FiMonitor, desc: 'Building responsive, pixel-perfect UIs with React and modern CSS frameworks.' },
  { title: 'Backend Development', icon: FiServer, desc: 'Creating robust server-side logic and business workflows with Node.js.' },
  { title: 'REST API Development', icon: FiCode, desc: 'Designing and implementing secure, scalable RESTful APIs.' },
  { title: 'Database Design', icon: FiDatabase, desc: 'Structuring relational and NoSQL databases for optimal performance.' },
  { title: 'Responsive Design', icon: FiSmartphone, desc: 'Ensuring your application looks and functions perfectly across all devices.' },
  { title: 'UI Implementation', icon: FiLayout, desc: 'Translating Figma designs into functional, accessible web components.' }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-dark relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">My Services</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {services.map((service, idx) => (
            <motion.div key={idx} variants={slideInLeft} className="glass p-8 rounded-3xl group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary transition-colors duration-300">
                <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{service.title}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
