// Loading.jsx
import React from "react";
import { motion } from "framer-motion";

const Loading = () => {
  // Variants untuk animasi lingkaran
  const ringVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [0.6, 0.8, 0.6],
      transition: {
        duration: 1.5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const textVariants = {
    initial: { y: 10, opacity: 0 },
    animate: (i) => ({
      y: 0,
      opacity: 1,
      transition: {
        delay: i * 0.1,
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1], // Custom cubic-bezier untuk smoothness
      },
    }),
  };

  const barVariants = {
    animate: {
      scaleX: [0, 1, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 flex items-center justify-center overflow-hidden">
      <div className="relative w-72 h-72 flex items-center justify-center">
        {/* Background subtle pulse effect */}
        <motion.div
          className="absolute inset-0 rounded-full bg-gradient-to-r from-red-500/20 via-purple-500/20 to-blue-500/20"
          variants={pulseVariants}
          animate="animate"
        />

        {/* Base circular track */}
        <div className="absolute inset-0 rounded-full border-8 border-gray-200 dark:border-gray-700 shadow-lg" />

        {/* Animated ring - Red */}
        <motion.div
          className="absolute inset-0 rounded-full border-8 border-transparent border-t-red-500 border-r-red-500 shadow-md shadow-red-400/50"
          variants={ringVariants}
          animate="animate"
          style={{ animationDuration: "2s" }}
        />

        {/* Animated ring - Blue */}
        <motion.div
          className="absolute inset-0 rounded-full border-8 border-transparent border-b-blue-500 border-l-blue-500 shadow-md shadow-blue-400/50"
          variants={ringVariants}
          animate="animate"
          style={{ animationDuration: "2.5s", animationDelay: "0.3s" }}
        />

        {/* Animated ring - Purple (reverse) */}
        <motion.div
          className="absolute inset-4 rounded-full border-4 border-transparent border-t-purple-400 border-r-purple-400 opacity-70 shadow-md shadow-purple-400/50"
          variants={ringVariants}
          animate="animate"
          style={{ animationDuration: "3s", animationDirection: "reverse" }}
        />

        {/* Logo container with subtle bounce */}
        <motion.div
          className="relative z-10 flex flex-col items-center justify-center"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
        >
          <div className="w-56 h-56 flex items-center justify-center">
            <img
              src="/Images/load.png"
              alt="Your Logo"
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>
      </div>

      {/* Loading text with smooth wave animation */}
      <div className="absolute bottom-20 text-center">
        <p className="text-gray-600 dark:text-gray-300 font-medium text-2xl tracking-widest">
          {"Loading...".split("").map((char, i) => (
            <motion.span
              key={i}
              className="inline-block"
              custom={i}
              variants={textVariants}
              initial="initial"
              animate="animate"
            >
              {char}
            </motion.span>
          ))}
        </p>
      </div>

      {/* Decorative gradient bar with smooth stretch */}
      <div className="absolute bottom-8 w-full flex justify-center">
        <motion.div
          className="h-2 bg-gradient-to-r from-red-500 via-purple-500 to-blue-500 rounded-full w-96 opacity-70"
          variants={barVariants}
          animate="animate"
        />
      </div>
    </div>
  );
};

export default Loading;