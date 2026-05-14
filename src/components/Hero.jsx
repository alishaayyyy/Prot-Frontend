import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Terminal, Code2, Cpu } from 'lucide-react';

const Hero = () => {
  const [index, setIndex] = useState(0);
  const words = ["MERN STACK DEVELOPER", "FULL-STACK ARCHITECT", "CS STUDENT", "PROBLEM SOLVER"];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 25, stiffness: 150 };
  const dx = useSpring(mouseX, springConfig);
  const dy = useSpring(mouseY, springConfig);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 3500);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      clearInterval(timer);
    };
  }, [mouseX, mouseY, words.length]);

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-white dark:bg-[#0b1120]">
      
      {/* Interactive Background Glow */}
      <motion.div 
        style={{ x: dx, y: dy }}
        className="fixed top-0 left-0 w-[500px] h-[500px] bg-accent-cyan/10 blur-[120px] rounded-full pointer-events-none -z-10 translate-x-[-50%] translate-y-[-50%]"
      />

      {/* Floating Tech Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-20 text-slate-400">
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 4 }} className="absolute top-1/4 left-[10%]"><Code2 size={40} /></motion.div>
        <motion.div animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 5, delay: 1 }} className="absolute bottom-1/4 right-[10%]"><Terminal size={38} /></motion.div>
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 6 }} className="absolute top-1/3 right-[15%] text-accent-cyan"><Cpu size={32} /></motion.div>
      </div>

      <div className="z-10 max-w-5xl mt-10 sm:mt-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block px-4 py-1.5 mb-6 border border-slate-200 dark:border-slate-800 rounded-full bg-white/50 dark:bg-slate-900/50 backdrop-blur-md"
        >
          <span className="text-[10px] sm:text-xs font-bold tracking-[0.2em] text-slate-500 dark:text-slate-400 uppercase">Available for Internships</span>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-6xl md:text-9xl font-black tracking-tight leading-none text-slate-900 dark:text-white"
        >
          ALISHA <br /> 
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-blue-500 to-indigo-600">
            AMIR
          </span>
        </motion.h1>

        <div className="mt-8 flex flex-col items-center gap-4">
          <div className="h-10 sm:h-12 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p 
                key={words[index]}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -25 }}
                transition={{ duration: 0.6, ease: "circOut" }}
                className="text-xl md:text-4xl font-bold tracking-tight text-slate-700 dark:text-slate-200 uppercase"
              >
                {words[index]}
              </motion.p>
            </AnimatePresence>
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="max-w-md text-sm sm:text-base text-slate-500 dark:text-slate-400 font-medium leading-relaxed px-4"
          >
            Crafting scalable web applications and intuitive digital experiences at <b>DHA Suffa University.</b>
          </motion.p>
        </div>

        {/* CTA Buttons - Connected to Sections */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row justify-center gap-4 mt-10 mb-20 sm:mb-0 relative z-20"
        >
          <a 
            href="#projects"
            className="px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold hover:shadow-[0_0_30px_-5px_rgba(34,211,238,0.4)] transition-all active:scale-95 whitespace-nowrap text-center"
          >
            View My Projects
          </a>
          <a 
            href="#contact"
            className="px-8 py-4 border-2 border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition-all whitespace-nowrap text-center"
          >
            Contact Me
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator - Hidden on Mobile */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="hidden md:flex absolute bottom-8 left-1/2 -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-accent-cyan to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="w-full h-1/2 bg-accent-cyan/40 dark:bg-white absolute top-0"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;