import { motion } from "framer-motion";

export function PawTracing() {
  const pathVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { duration: 2, ease: "easeInOut" },
        opacity: { duration: 0.5 }
      }
    },
    exit: {
      opacity: 0,
      transition: { duration: 1 }
    }
  };

  return (
    <div className="w-full h-full flex items-center justify-center">
      <motion.svg
        width="100%"
        height="100%"
        viewBox="0 0 100 100"
        initial="hidden"
        animate="visible"
        className="w-32 h-32 md:w-48 md:h-48 text-primary-foreground/20"
      >
        {/* Simplified Paw Path */}
        <motion.path
          d="M30,55 C20,50 20,30 35,30 C40,30 45,35 50,40 C55,35 60,30 65,30 C80,30 80,50 70,55 C75,60 80,70 75,80 C70,90 60,90 55,80 C50,85 45,80 45,80 C45,80 40,85 35,80 C30,90 20,90 15,80 C10,70 15,60 20,55 Z"
          className="stroke-current fill-none stroke-[3]"
          variants={pathVariants}
          // Loop the animation manually by key switching in parent if needed, 
          // but for simple continuous effect we can use repeat in transition
          transition={{
            repeat: Infinity,
            repeatType: "reverse",
            duration: 3
          }}
        />
        {/* Pads */}
        <motion.circle cx="35" cy="30" r="8" className="fill-current opacity-20" 
           animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2 }} />
        <motion.circle cx="65" cy="30" r="8" className="fill-current opacity-20"
           animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2, delay: 0.2 }} />
        <motion.circle cx="20" cy="50" r="6" className="fill-current opacity-20"
           animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2, delay: 0.4 }} />
        <motion.circle cx="80" cy="50" r="6" className="fill-current opacity-20"
           animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 2, delay: 0.6 }} />
      </motion.svg>
    </div>
  );
}

export function FloatingPaws() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-primary/30"
          initial={{ 
            y: Math.random() * 100 + 100 + "%", 
            x: Math.random() * 100 + "%",
            opacity: 0,
            rotate: 0 
          }}
          animate={{ 
            y: "-20%", 
            opacity: [0, 0.5, 0],
            rotate: [0, 45, -45, 0]
          }}
          transition={{ 
            duration: Math.random() * 10 + 10, 
            repeat: Infinity, 
            ease: "linear",
            delay: Math.random() * 5
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C10 2 8.5 3.5 8.5 5.5C8.5 7.5 10 9 12 9C14 9 15.5 7.5 15.5 5.5C15.5 3.5 14 2 12 2Z" />
            <path d="M4.5 9C2.5 9 1 10.5 1 12.5C1 14.5 2.5 16 4.5 16C6.5 16 8 14.5 8 12.5C8 10.5 6.5 9 4.5 9Z" />
            <path d="M19.5 9C17.5 9 16 10.5 16 12.5C16 14.5 17.5 16 19.5 16C21.5 16 23 14.5 23 12.5C23 10.5 21.5 9 19.5 9Z" />
            <path d="M7.7 18C5.5 18 4 19.5 5 21.5C6 23.5 10 24 12 22C14 24 18 23.5 19 21.5C20 19.5 18.5 18 16.3 18C14.5 18 14 16 12 16C10 16 9.5 18 7.7 18Z" />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
