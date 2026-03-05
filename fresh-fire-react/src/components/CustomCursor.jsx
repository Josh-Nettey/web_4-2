import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useMotionTemplate } from 'framer-motion';

export default function CustomCursor() {
  // Start the aura in the center of the screen
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  // We use a spring to give the glow a smooth, heavy "trailing" effect 
  // so it glides behind the mouse rather than snapping rigidly
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 200, mass: 0.8 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 200, mass: 0.8 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // Creates a massive 800px soft glowing orb that fades beautifully into the darkness
  // We use a very subtle white/blue tint to match the starry background vibe
  const background = useMotionTemplate`radial-gradient(circle 800px at ${smoothX}px ${smoothY}px, rgba(255, 255, 255, 0.10), transparent 10%)`;

  return (
    <motion.div
      // z-[1] ensures it sits ABOVE your body's starry background, but BEHIND all your text and sections (which are z-10)
      className="fixed inset-0 pointer-events-none z-[1] mix-blend-screen hidden md:block"
      style={{ background }}
    />
  );
}