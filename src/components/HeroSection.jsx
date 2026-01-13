import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const HeroSection = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Icon positions and data
  const icons = [
    {
      id: 'gear',
      position: 'top-[110px] left-[16%]',
      svg: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/>
        </svg>
      ),
      delay: 0.2,
    },
    {
      id: 'document',
      position: 'top-[190px] left-[9%]',
      svg: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
          <polyline points="14 2 14 8 20 8"/>
          <line x1="16" y1="13" x2="8" y2="13"/>
          <line x1="16" y1="17" x2="8" y2="17"/>
          <polyline points="10 9 9 9 8 9"/>
        </svg>
      ),
      delay: 0.4,
    },
    {
      id: 'wrench-left',
      position: 'top-[260px] left-[14%]',
      svg: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      ),
      delay: 0.6,
    },
    {
      id: 'wrench-right',
      position: 'top-[120px] right-[15%]',
      svg: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
        </svg>
      ),
      delay: 0.3,
    },
    {
      id: 'arrow',
      position: 'top-[230px] right-[10%]',
      svg: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="23 4 23 10 17 10"/>
          <polyline points="1 20 1 14 7 14"/>
          <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/>
        </svg>
      ),
      delay: 0.5,
    },
    {
      id: 'handshake',
      position: 'bottom-[80px] right-[22%]',
      svg: (
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M11 12h2a2 2 0 1 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14"/>
          <path d="M7 18h1a2 2 0 0 0 0-4h-3c-.6 0-1.1.2-1.4.6L3 14"/>
          <path d="M22 10h-4l-3-3H9l-3 3H2"/>
        </svg>
      ),
      delay: 0.7,
    },
  ];

  const iconVariants = {
    hidden: { opacity: 0, scale: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        delay: i * 0.1 + 0.5,
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    }),
    float: {
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  };

  return (
    <>
      {/* Navigation */}
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-froid-blue/98 backdrop-blur-md shadow-lg'
            : 'bg-froid-blue/96 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <motion.img
              src="/assets/froid-logo.png"
              alt="Froid logo"
              className="h-10 sm:h-12"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400 }}
            />
            <nav className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-white text-sm font-semibold hover:text-froid-yellow transition-colors">
                HOME
              </a>
              <a href="#about" className="text-white/90 text-sm font-medium hover:text-froid-yellow transition-colors">
                ABOUT
              </a>
              <a href="#solutions" className="text-white/90 text-sm font-medium hover:text-froid-yellow transition-colors">
                SOLUTIONS
              </a>
              <a href="#contact" className="text-white/90 text-sm font-medium hover:text-froid-yellow transition-colors">
                CUSTOMERS
              </a>
            </nav>
            <motion.a
              href="#contact"
              className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-froid-yellow transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              CONTACT US
            </motion.a>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-40"
      >
        {/* Blue curved gradient background with 10px rounded corners - extends further down */}
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute inset-0 bg-gradient-to-br from-froid-blue via-froid-blue to-blue-700 rounded-[10px]"
          style={{
            clipPath: 'polygon(0 0, 100% 0, 100% 75%, 0 100%)',
            minHeight: '120vh',
          }}
        />

        {/* Container for content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center justify-center text-center"
          >
            {/* Main Headline */}
            <motion.h1
              variants={textVariants}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 max-w-5xl"
            >
              One-stop App for
              <br />
              <span className="relative inline-block">
                <motion.span
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8, duration: 0.6 }}
                >
                  hassle-free service
                </motion.span>
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ delay: 1.2, duration: 0.6, ease: "easeOut" }}
                  className="absolute bottom-[-0.4rem] left-0 right-0 h-2 bg-froid-yellow rounded-full"
                />
              </span>
              .
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              variants={textVariants}
              className="text-lg sm:text-xl md:text-2xl text-white/90 mt-6 font-medium"
            >
              AI Powered Field Service Solution
            </motion.p>
          </motion.div>
        </div>

        {/* Floating Icons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {icons.map((icon, index) => (
            <motion.div
              key={icon.id}
              custom={index}
              variants={iconVariants}
              initial="hidden"
              animate={["visible", "float"]}
              className={`absolute ${icon.position} hidden lg:block`}
            >
              <div className="w-16 h-16 rounded-full border-2 border-white/80 flex items-center justify-center bg-froid-blue/35 backdrop-blur-sm">
                <div className="text-white">
                  {icon.svg}
                </div>
              </div>
            </motion.div>
          ))}

          {/* Connecting Lines SVG */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none hidden lg:block"
            preserveAspectRatio="none"
          >
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.4 }}
              transition={{ delay: 1.5, duration: 1 }}
              x1="8%"
              y1="15%"
              x2="12%"
              y2="28%"
              stroke="white"
              strokeWidth="2"
            />
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.4 }}
              transition={{ delay: 1.7, duration: 1 }}
              x1="12%"
              y1="28%"
              x2="10%"
              y2="50%"
              stroke="white"
              strokeWidth="2"
            />
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.4 }}
              transition={{ delay: 1.6, duration: 1 }}
              x1="88%"
              y1="18%"
              x2="90%"
              y2="35%"
              stroke="white"
              strokeWidth="2"
            />
            <motion.line
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.4 }}
              transition={{ delay: 1.8, duration: 1 }}
              x1="90%"
              y1="35%"
              x2="86%"
              y2="55%"
              stroke="white"
              strokeWidth="2"
            />
          </svg>
        </div>
      </section>
    </>
  );
};

export default HeroSection;
