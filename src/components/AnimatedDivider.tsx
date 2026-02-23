import { motion } from "motion/react";
import { useEffect, useState } from "react";

interface AnimatedDividerProps {
  theme?: 'light' | 'dark';
}

export function AnimatedDivider({ theme = 'dark' }: AnimatedDividerProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById('animated-divider');
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, []);

  const lineColor = theme === 'light' ? '#D4AF7A' : '#D4AF7A';
  const diamondColor = theme === 'light' ? '#D4AF7A' : '#D4AF7A';

  return (
    <div 
      id="animated-divider"
      className={`relative h-24 flex items-center justify-center ${theme === 'light' ? 'bg-white' : 'bg-zinc-950'}`}
    >
      <div className="w-full max-w-6xl px-6 flex items-center justify-center gap-4">
        {/* Left Line */}
        <motion.div
          className="h-[1px] flex-1"
          style={{ backgroundColor: lineColor, opacity: 0.4 }}
          initial={{ scaleX: 0 }}
          animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{ transformOrigin: "right" }}
        />

        {/* Center Diamond */}
        <motion.div
          className="relative"
          initial={{ scale: 0, rotate: 0 }}
          animate={isVisible ? { scale: 1, rotate: 45 } : { scale: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
        >
          {/* Outer diamond ring */}
          <motion.div
            className="w-6 h-6 border-2 relative"
            style={{ borderColor: diamondColor }}
            animate={isVisible ? { 
              rotate: [0, 360],
              scale: [1, 1.1, 1]
            } : {}}
            transition={{ 
              rotate: { duration: 8, repeat: Infinity, ease: "linear" },
              scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
            }}
          >
            {/* Inner diamond */}
            <div 
              className="absolute inset-1 transform"
              style={{ backgroundColor: diamondColor, opacity: 0.6 }}
            />
          </motion.div>
          
          {/* Shimmer effect */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{ 
              background: `radial-gradient(circle, ${diamondColor}40 0%, transparent 70%)`,
            }}
            animate={isVisible ? {
              scale: [1, 1.5, 1],
              opacity: [0.5, 0, 0.5]
            } : {}}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </motion.div>

        {/* Right Line */}
        <motion.div
          className="h-[1px] flex-1"
          style={{ backgroundColor: lineColor, opacity: 0.4 }}
          initial={{ scaleX: 0 }}
          animate={isVisible ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          style={{ transformOrigin: "left" }}
        />
      </div>

      {/* Decorative dots on sides */}
      <motion.div
        className="absolute left-1/4 top-1/2"
        initial={{ opacity: 0, scale: 0 }}
        animate={isVisible ? { opacity: 0.3, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <div 
          className="w-1 h-1 rounded-full"
          style={{ backgroundColor: diamondColor }}
        />
      </motion.div>
      
      <motion.div
        className="absolute right-1/4 top-1/2"
        initial={{ opacity: 0, scale: 0 }}
        animate={isVisible ? { opacity: 0.3, scale: 1 } : { opacity: 0, scale: 0 }}
        transition={{ duration: 0.5, delay: 0.8 }}
      >
        <div 
          className="w-1 h-1 rounded-full"
          style={{ backgroundColor: diamondColor }}
        />
      </motion.div>
    </div>
  );
}
