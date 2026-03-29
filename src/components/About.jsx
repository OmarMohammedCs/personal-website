import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";


const Terminal = ({ children, className = "", ref }) => (
  <div
    ref={ref}
    className={`bg-gray-900 text-gray-100 p-4 rounded-xl shadow-2xl border border-gray-700 overflow-hidden font-mono ${className}`}
    style={{ 
      maxHeight: '400px',
      overflowY: 'auto',
      scrollBehavior: 'smooth'
    }}
  >
    {children}
  </div>
);

const TypingAnimation = ({ children, delay = 0, className = "" }) => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < children.length) {
      const timeout = setTimeout(() => {
        setDisplayText(prev => prev + children[currentIndex]);
        setCurrentIndex(prev => prev + 1);
      }, 50 + delay);

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, children, delay]);

  return <div className={`${className} mb-2`}>{displayText}</div>;
};

const AnimatedSpan = ({ children, delay = 0, className = "" }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay / 1000 }}
      className={`${className} mb-3`}
    >
      {children}
    </motion.div>
  );
};


export function AboutTerminal({ className }) {
  const terminalRef = useRef(null);
  
const terminalContent = [
  {
    type: "command",
    text: "> whoami",
    delay: 0,
  },
  {
    type: "output",
    text: "Omar Mohammed",
    delay: 1200,
    color: "text-green-400",
  },
  {
    type: "command",
    text: "> cat about.txt",
    delay: 2200,
  },
  {
    type: "output",
    text: "Full Stack MERN Developer | Business Information Systems Student",
    delay: 3200,
    color: "text-gray-300",
  },
  {
    type: "output",
    text: "I build scalable web applications with clean architecture, reusable components, and optimized backend APIs.",
    delay: 4800,
    color: "text-gray-300",
  },
  {
    type: "output",
    text: "I focus on performance, maintainability, and smooth user experience.",
    delay: 6200,
    color: "text-gray-300",
  },
  {
    type: "command",
    text: "> ls skills",
    delay: 7800,
  },
  {
    type: "output",
    text: "Node.js  Express  React  MongoDB  JavaScript  Git  REST APIs",
    delay: 9000,
    color: "text-yellow-300",
  },
  {
    type: "command",
    text: "> echo connect",
    delay: 11000,
  },
  {
    type: "output",
    text: "omar.mohammedcs@gmail.com | https://www.linkedin.com/in/omar-mohammed14/ | https://github.com/OmarMohammedCs",
    delay: 12500,
    color: "text-purple-300",
  },
];

  useEffect(() => {
    const scrollToBottom = () => {
      if (terminalRef.current) {
        terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
      }
    };
 
    const timeouts = terminalContent.map((item, index) => {
      return setTimeout(scrollToBottom, item.delay + 500);
    });

    return () => {
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, []);

  return (
    <Terminal className={className} ref={terminalRef}>
      <div className="flex items-center gap-2 mb-4">
        <div className="flex gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full"></div>
          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
        </div>
        <div className="text-sm text-gray-500">bash — 80×30</div>
      </div>
      
      {terminalContent.map((item, index) => {
        if (item.type === "command") {
          return (
            <TypingAnimation key={index} delay={item.delay} className={item.color || "text-blue-400"}>
              {item.text}
            </TypingAnimation>
          );
        } else {
          return (
            <AnimatedSpan key={index} delay={item.delay} className={item.color}>
              {item.text}
            </AnimatedSpan>
          );
        }
      })}
      
      <div className="flex items-center">
        <span className="text-green-400 mr-2">{">"}</span>
        <div className="w-2 h-5 bg-green-400 animate-pulse"></div>
      </div>
    </Terminal>
  );
}

 
const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-blue-50 to-purple-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
        >
          About Me
        </motion.h2>

        <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
        
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex-1 flex justify-center"
          >
            <div className="relative w-72 h-72">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl opacity-70 blur-lg"
                animate={{
                  rotate: [0, 5, -5, 0],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 10,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="relative w-full h-full rounded-2xl bg-gray-800 overflow-hidden flex items-center justify-center border-2 border-gray-700 shadow-2xl"
              >
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  viewport={{ once: true }}
                  className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
                >
                  <img src="/3w.png" alt="" className="object-cover" />
                </motion.div>
              </motion.div>
            </div>
          </motion.div>

          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <AboutTerminal />
          </motion.div>
        </div>
      </div>

      
      <style jsx>{` 
        .bg-gray-900::-webkit-scrollbar {
          width: 10px;
        }
        
        .bg-gray-900::-webkit-scrollbar-track {
          background: rgba(75, 85, 99, 0.3);
          border-radius: 5px;
        }
        
        .bg-gray-900::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #3b82f6, #8b5cf6);
          border-radius: 5px;
          border: 2px solid rgba(255, 255, 255, 0.1);
        }
        
        .bg-gray-900::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #2563eb, #7c3aed);
        }
         
        .dark .bg-gray-900::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
        }
      `}</style>
    </section>
  );
};

export default About;