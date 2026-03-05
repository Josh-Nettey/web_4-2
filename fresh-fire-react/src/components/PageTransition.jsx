import { motion } from 'framer-motion';

export default function PageTransition({ children }) {
  return (
    <motion.div
      // INITIAL: The new page starts slightly shrunk, heavily blurred, and over-saturated (like looking through thick glass)
      initial={{ 
        opacity: 0, 
        scale: 0.95, 
        filter: 'blur(20px) saturate(200%)' 
      }}
      // ANIMATE: It smoothly snaps into perfectly sharp focus, full size, and normal colors
      animate={{ 
        opacity: 1, 
        scale: 1, 
        filter: 'blur(0px) saturate(100%)' 
      }}
      // EXIT: The old page "melts" toward the user, expanding and blurring out into the dark background
      exit={{ 
        opacity: 0, 
        scale: 1.05, 
        filter: 'blur(20px) saturate(50%)' 
      }}
      transition={{ 
        duration: 0.7, 
        // This specific custom easing curve creates that heavy, viscous "liquid" timing
        ease: [0.22, 1, 0.36, 1] 
      }}
      className="w-full h-full origin-center will-change-transform will-change-filter"
    >
      {children}
    </motion.div>
  );
}