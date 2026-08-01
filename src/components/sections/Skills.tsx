import { motion } from 'framer-motion';
import { staggerContainer, slideInLeft } from '../../utils/animations';
import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiTailwindcss, SiBootstrap, SiMui,
  SiNodedotjs, SiExpress, SiJsonwebtokens,
  SiMysql, SiMongodb,
  SiGit, SiGithub, SiPostman, SiDocker, SiFigma
} from 'react-icons/si';
import { FiCode } from 'react-icons/fi';

const skillCategories = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', icon: SiHtml5, color: 'text-orange-500', level: 90 },
      { name: 'CSS3', icon: SiCss, color: 'text-blue-500', level: 85 },
      { name: 'JavaScript', icon: SiJavascript, color: 'text-yellow-400', level: 85 },
      { name: 'TypeScript', icon: SiTypescript, color: 'text-blue-600', level: 80 },
      { name: 'React.js', icon: SiReact, color: 'text-cyan-400', level: 90 },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: 'text-cyan-500', level: 95 },
      { name: 'Bootstrap', icon: SiBootstrap, color: 'text-purple-600', level: 85 },
      { name: 'Material UI', icon: SiMui, color: 'text-blue-500', level: 80 },
    ]
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: 'text-green-500', level: 85 },
      { name: 'Express.js', icon: SiExpress, color: 'text-gray-500', level: 85 },
      { name: 'REST API', icon: SiNodedotjs, color: 'text-green-600', level: 90 },
      { name: 'JWT Auth', icon: SiJsonwebtokens, color: 'text-pink-500', level: 85 },
    ]
  },
  {
    title: 'Database',
    skills: [
      { name: 'MySQL', icon: SiMysql, color: 'text-blue-700', level: 85 },
      { name: 'MongoDB', icon: SiMongodb, color: 'text-green-600', level: 80 },
    ]
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', icon: SiGit, color: 'text-orange-600', level: 90 },
      { name: 'GitHub', icon: SiGithub, color: 'text-gray-800 dark:text-white', level: 90 },
      { name: 'VS Code', icon: FiCode, color: 'text-blue-500', level: 95 },
      { name: 'Postman', icon: SiPostman, color: 'text-orange-500', level: 90 },
      { name: 'Docker', icon: SiDocker, color: 'text-blue-600', level: 75 },
      { name: 'Figma', icon: SiFigma, color: 'text-pink-500', level: 80 },
    ]
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">My Skills</h2>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={staggerContainer}
              className="glass p-8 rounded-3xl"
            >
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8 flex items-center gap-3">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill) => (
                  <motion.div key={skill.name} variants={slideInLeft} className="relative">
                    <div className="flex justify-between items-center mb-2">
                      <div className="flex items-center gap-2">
                        <skill.icon className={`w-5 h-5 ${skill.color}`} />
                        <span className="font-medium text-gray-700 dark:text-gray-300">{skill.name}</span>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
