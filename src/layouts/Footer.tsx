import { FiGithub, FiLinkedin, FiMail, FiPhone, FiArrowUp } from 'react-icons/fi';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-50 dark:bg-dark-card border-t border-gray-200 dark:border-gray-800 py-12">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <h2 className="text-2xl font-bold text-primary dark:text-white mb-2">Praveena.</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm">
              Full Stack Developer building scalable, premium, and responsive web applications.
            </p>
          </div>

          <div className="flex gap-4">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-dark rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
              <FiGithub className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-3 bg-white dark:bg-dark rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
              <FiLinkedin className="w-5 h-5" />
            </a>
            <a href="mailto:contact@example.com" className="p-3 bg-white dark:bg-dark rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
              <FiMail className="w-5 h-5" />
            </a>
            <a href="tel:+1234567890" className="p-3 bg-white dark:bg-dark rounded-full shadow-sm hover:shadow-md hover:text-primary transition-all">
              <FiPhone className="w-5 h-5" />
            </a>
          </div>

        </div>

        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            © {new Date().getFullYear()} Praveena J. All rights reserved.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors"
          >
            Back to Top <FiArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
