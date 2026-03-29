import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeIndicator, setActiveIndicator] = useState({ width: 0, left: 0 })
  const navRef = useRef(null)

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ]

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const activeItem = navRef.current?.querySelector('button[data-active="true"]')
    if (activeItem) {
      setActiveIndicator({
        width: activeItem.offsetWidth,
        left: activeItem.offsetLeft,
      })
    }
  }, [isMobileMenuOpen])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) element.scrollIntoView({ behavior: 'smooth' })
    setIsMobileMenuOpen(false)
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', damping: 15, stiffness: 100 }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl shadow-lg py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">

        {/* Logo */}
        <motion.div whileHover={{ scale: 1.05 }} className="cursor-pointer">
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Omar.dev
          </span>
        </motion.div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex relative" ref={navRef}>
          <div className="flex space-x-1 bg-white/10 dark:bg-gray-800/10 backdrop-blur-md rounded-full p-1 border border-gray-200/20 dark:border-gray-700/20">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                whileHover={{ y: -2 }}
                onClick={() => scrollToSection(item.id)}
                className="px-4 py-2 rounded-full text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-all hover:bg-white/20 cursor-pointer"
              >
                {item.label}
              </motion.button>
            ))}
          </div>

          {/* Active Indicator */}
          <motion.div
            className="absolute bottom-0 h-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full"
            animate={{
              width: activeIndicator.width,
              left: activeIndicator.left,
            }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
          />
        </nav>

        {/* Actions */}
        <div className="flex items-center space-x-3">

          {/* Download CV */}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="Omar Mohammed CV.pdf"
            download
            className="hidden md:flex items-center bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold py-2 px-5 rounded-full shadow-md hover:shadow-xl transition"
          >
            Download CV
          </motion.a>

          {/* Mobile Button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2 rounded-full bg-gray-100 dark:bg-gray-800"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <div className="w-6 h-6 flex flex-col justify-center items-center relative">
              <motion.span
                animate={isMobileMenuOpen ? { rotate: 45, y: 5 } : {}}
                className="w-full h-0.5 bg-current absolute"
              />
              <motion.span
                animate={isMobileMenuOpen ? { opacity: 0 } : {}}
                className="w-full h-0.5 bg-current absolute"
              />
              <motion.span
                animate={isMobileMenuOpen ? { rotate: -45, y: -5 } : {}}
                className="w-full h-0.5 bg-current absolute"
              />
            </div>
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-white dark:bg-gray-900 shadow-xl"
          >
            <div className="px-6 py-6 flex flex-col space-y-5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-gray-700 dark:text-gray-300 text-lg font-medium hover:text-blue-500 transition"
                >
                  {item.label}
                </button>
              ))}

              <a
                href="Omar Mohammed CV.pdf"
                download
                className="text-center bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-lg font-semibold"
              >
                Download CV
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Header