import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('languages')
  
  const skillsData = {
    languages: [
      { name: 'JavaScript', level: 90 },
      { name: 'TypeScript', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'PHP', level: 70 }
    ],
    backend: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 85 },
      { name: 'NestJS', level: 75 }
    ],
    frontend: [
      { name: 'React.js', level: 85 },
      { name: 'Next.js', level: 80 },
      { name: 'Tailwind CSS', level: 90 },
      { name: 'Bootstrap', level: 85 },
      { name: 'shadcn/ui', level: 75 },
      { name: 'Framer Motion', level: 70 }
    ],
    databases: [
      { name: 'MySQL', level: 80 },
      { name: 'SQLite', level: 85 },
      { name: 'MongoDB', level: 75 }
    ],
    tools: [
      { name: 'Git & GitHub', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'Docker', level: 60 }
    ]
  }

  const categories = [
    { id: 'languages', name: 'Languages' },
    { id: 'backend', name: 'Backend' },
    { id: 'frontend', name: 'Frontend' },
    { id: 'databases', name: 'Databases' },
    { id: 'tools', name: 'Tools & Others' }
  ]

  const tabVariants = {
    inactive: { 
      scale: 1,
      transition: { duration: 0.2 }
    },
    active: { 
      scale: 1.05,
      transition: { duration: 0.2 }
    }
  }

  const skillItemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (index) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: index * 0.1,
        duration: 0.5,
        ease: "easeOut"
      }
    })
  }


  const progressBarVariants = {
    hidden: { width: 0 },
    visible: (level) => ({
      width: `${level}%`,
      transition: {
        delay: 0.3,
        duration: 1.2,
        ease: "easeOut"
      }
    })
  }

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="section-title"> Skills</h2>
        
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map(category => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full font-medium transition-all ${
                  activeCategory === category.id 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
                variants={tabVariants}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                animate={activeCategory === category.id ? "active" : "inactive"}
              >
                {category.name}
              </motion.button>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence mode="wait">
              {skillsData[activeCategory].map((skill, index) => (
                <motion.div 
                  key={skill.name}
                  className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-md hover:shadow-lg transition-shadow card-hover"
                  variants={skillItemVariants}
                  initial="hidden"
                  animate="visible"
                  custom={index}
                  whileHover={{ 
                    y: -5,
                    transition: { duration: 0.2 }
                  }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-medium text-gray-800 dark:text-gray-200">{skill.name}</span>
                    <span className="text-sm text-blue-600 dark:text-blue-400">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                    <motion.div 
                      className="bg-gradient-to-r from-blue-500 to-purple-600 h-2.5 rounded-full"
                      variants={progressBarVariants}
                      initial="hidden"
                      animate="visible"
                      custom={skill.level}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills