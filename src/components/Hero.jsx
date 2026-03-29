import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaLinkedinIn, FaGithub } from "react-icons/fa";

const Hero = () => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
const fullText = "Full Stack MERN Developer";

  useEffect(() => {
    if (currentIndex < fullText.length) {
      const timeout = setTimeout(() => {
        setDisplayText(fullText.substring(0, currentIndex + 1));
        setCurrentIndex(currentIndex + 1);
      }, 100);
      
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, fullText]);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
 
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  const imageVariants = {
    hidden: { x: 100, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };
 
  const socialLinks = [
    {
      name: 'whatsapp',
      url: 'https://wa.me/2001158637317',
      icon: <FaWhatsapp className='text-[#25D366]' />
    },
    {
      name: 'github',
      url: 'https://github.com/OmarMohammedCs',
      icon: <FaGithub className='text-[#181717]' />
    },
    {
      name: 'linkedin',
      url: 'https://www.linkedin.com/in/omar-mohammed14/',
      icon: <FaLinkedinIn className='text-[#0A66C2]' />
    }
  ];

  return (
    <section className="min-h-screen flex items-center justify-center relative bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800 overflow-hidden lg:pl-28 pt-14" id='home'> 
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float"></div>
        <div className="absolute top-40 right-1/4 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-2000"></div>
        <div className="absolute bottom-20 left-1/3 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-float animation-delay-4000"></div>
      </div>
      
      <div className="container mx-auto px-4 md:px-6 z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-10 py-10">
 
          <motion.div 
            className="md:w-1/2 text-center md:text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.h1 
              className="text-4xl md:text-6xl font-bold text-gray-800 dark:text-white mb-4"
              variants={itemVariants}
            >
              Omar Mohammed
            </motion.h1>
            
            <motion.div 
              className="h-8 mb-6"
              variants={itemVariants}
            >
              <h2 className="text-xl md:text-2xl font-semibold text-blue-600 dark:text-blue-400">
                {displayText}<span className="animate-pulse">|</span>
              </h2>
            </motion.div>
            
            <motion.p 
              className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mb-8"
              variants={itemVariants}
            >
Full Stack MERN Developer specializing in building end-to-end web applications using MongoDB, Express, React, and Node.js with a focus on clean architecture, scalability, and seamless user experiences.
            </motion.p>
            
            <motion.div 
              className="flex flex-wrap gap-4 justify-center md:justify-start"
              variants={itemVariants}
            >
              <button 
                onClick={() => scrollToSection('projects')}
                className="btn-primary bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
              >
                View My Work
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="bg-white dark:bg-gray-800 text-gray-800 dark:text-white font-semibold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200 dark:border-gray-700 transform hover:-translate-y-1"
              >
                About Me
              </button>
            </motion.div>
 
            <motion.div 
              className="flex justify-center md:justify-start gap-4 mt-8"
              variants={itemVariants}
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 rounded-full bg-white dark:bg-gray-800 flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300 hover:bg-blue-50 dark:hover:bg-gray-700"
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 + 0.5 }}
                  aria-label={social.name}
                >
                  <span className="text-xl">{social.icon}</span>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
 
          <motion.div 
            className="md:w-1/2 flex justify-center"
            variants={imageVariants}
            initial="hidden"
            animate="visible"
          >
            <div className="relative">
              <motion.div
                className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl opacity-20 blur-xl"
                animate={{
                  rotate: [0, 5, 0, -5, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
              
              <motion.div
                className="relative w-64 h-64 md:w-80 md:h-80 rounded-3xl bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-800 dark:to-gray-900 overflow-hidden shadow-2xl border-4 border-white dark:border-gray-800"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
              >
                {/* صورة الشخصية */}
                <div className="w-full h-full flex items-center justify-center">
                  <motion.div 
                    className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.5 }}
                  >
                    <img src="/1w.jpg" alt="Omar Mohammed" className="w-full h-full object-cover" />
                  </motion.div>
                </div>
                 
                <div className="absolute bottom-0 left-0 right-0 h-1/4 bg-gradient-to-t from-white/30 to-transparent dark:from-gray-900/30"></div>
              </motion.div>
               
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className={`absolute w-8 h-8 md:w-10 md:h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 opacity-70 ${i === 0 ? '-top-4 -left-4 md:-top-5 md:-left-5' : i === 1 ? '-top-2 -right-2 md:-top-3 md:-right-3' : '-bottom-3 -right-4 md:-bottom-4 md:-right-6'}`}
                  animate={{
                    y: [0, -10, 0],
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: i * 0.5,
                  }}
                />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
       
      <motion.div 
        className="absolute bottom-3 lg:bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
 
      <style jsx>{`
        @keyframes float {
          0% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
          100% { transform: translateY(0px) rotate(0deg); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default Hero;