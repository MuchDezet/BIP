import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const slides = [
  {
    background: '/img/COCO.png',
    title: 'Coconut',
    subtitle: 'Premium Coconut Exports – Fresh Coconuts, Coconut Oil, and High-Quality Derivatives for Global Markets!',
    label: 'containerized Coconut & Derivatives',
    buttonText: 'See Details',
  },
  {
    background: 'img/pall.png',
    title: 'Wood Pellets',
    subtitle: 'Premium Wood Pellets for Sustainable Energy – High Calorific Value, Eco-Friendly Biomass Fuel for Global Markets!',
    label: 'containerized wood pellets for export',
    buttonText: 'See Details',
  },
  {
    background: 'img/ferr.png',
    title: 'Fertilizer',
    subtitle: 'Premium Organic & Chemical Fertilizers for High-Yield Agriculture – Boost Crop Growth with Certified, Eco-Friendly Nutrients!',
    label: 'containerized fertilizer suppliers Indonesia',
    buttonText: 'See Details',
  },
  {
    background: 'img/car.jpg',
    title: 'Industrial',
    subtitle: 'Briquette, Charcoal, Coconut Shell & Rice Husk for Industrial Heating – High Calorific Value, Sustainable Energy, and Eco-Friendly Biomass Fuel for Global Markets!',
    label: 'Household Fuel',
    buttonText: 'See Details',
  },
  {
    background: 'img/meal.png',
    title: 'Fishmeal',
    subtitle: 'Premium Fishmeal & Animal Nutrition Solutions – Your Trusted Source for High-Protein Feed Ingredients!',
    label: 'Fishmeal for Animal & Aquaculture Feed',
    buttonText: 'See Details',
  },
  {
    background: 'img/mill.png',
    title: 'Miscellaneous',
    subtitle: 'Premium Miscellaneous Goods Solutions – Your Trusted Source for Diverse Industrial & Commercial Products!',
    label: 'Reliable supplier for varied commodities',
    buttonText: 'See Details',
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [previousSlide, setPreviousSlide] = useState(0);
  const [direction, setDirection] = useState(1);
  const [dragStart, setDragStart] = useState(0);
  const [dragPosition, setDragPosition] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  
  const containerRef = useRef(null);
  const intervalRef = useRef(null);
  const progressRef = useRef(null);
  const progressAnimationRef = useRef(null);

  // Auto slide every 8 seconds
  useEffect(() => {
    startAutoSlide();
    return () => {
      clearInterval(intervalRef.current);
      if (progressAnimationRef.current) {
        cancelAnimationFrame(progressAnimationRef.current);
      }
    };
  }, []);

  // Progress bar animation
  useEffect(() => {
    if (progressRef.current) {
      let start = null;
      const duration = 8000; // 8 seconds
      
      const animate = (timestamp) => {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const progress = Math.min(elapsed / duration, 1);
        
        if (progressRef.current) {
          progressRef.current.style.width = `${progress * 100}%`;
        }
        
        if (progress < 1) {
          progressAnimationRef.current = requestAnimationFrame(animate);
        }
      };
      
      // Reset and start animation
      if (progressRef.current) {
        progressRef.current.style.width = '0%';
      }
      progressAnimationRef.current = requestAnimationFrame(animate);
      
      return () => {
        if (progressAnimationRef.current) {
          cancelAnimationFrame(progressAnimationRef.current);
        }
      };
    }
  }, [currentSlide]);

  const startAutoSlide = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      if (!isDragging && !isAnimating) {
        handleSlideChange((currentSlide + 1) % slides.length);
      }
    }, 8000);
  };

  const handleSlideChange = (newIndex) => {
    if (isAnimating || newIndex === currentSlide) return;
    
    setIsAnimating(true);
    setPreviousSlide(currentSlide);
    setDirection(newIndex > currentSlide ? 1 : -1);
    setCurrentSlide(newIndex);
    startAutoSlide();
    
    // Reset the animation after it completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 600);
  };

  const goToPrevious = () => {
    const newIndex = currentSlide === 0 ? slides.length - 1 : currentSlide - 1;
    handleSlideChange(newIndex);
  };

  const goToNext = () => {
    const newIndex = currentSlide === slides.length - 1 ? 0 : currentSlide + 1;
    handleSlideChange(newIndex);
  };

  const handleDragStart = (e) => {
    if (isAnimating) return;
    setIsDragging(true);
    setDragStart(e.clientX || (e.touches && e.touches[0].clientX) || 0);
    clearInterval(intervalRef.current);
    if (progressAnimationRef.current) {
      cancelAnimationFrame(progressAnimationRef.current);
    }
  };

  const handleDragMove = (e) => {
    if (!isDragging) return;
    const clientX = e.clientX || (e.touches && e.touches[0].clientX) || 0;
    const newPosition = clientX - dragStart;
    
    // Apply resistance at edges
    const containerWidth = containerRef.current?.offsetWidth || 1000;
    const resistance = 0.25;
    const maxDrag = containerWidth * 0.5;
    
    if (Math.abs(newPosition) > maxDrag) {
      const overDrag = Math.abs(newPosition) - maxDrag;
      const resistedOverDrag = overDrag * resistance;
      const resistedPosition = maxDrag + resistedOverDrag;
      setDragPosition(newPosition > 0 ? resistedPosition : -resistedPosition);
    } else {
      setDragPosition(newPosition);
    }
  };

  const handleDragEnd = () => {
    if (!isDragging) return;
    
    setIsDragging(false);
    
    // Calculate threshold based on width
    const threshold = Math.min(100, containerRef.current?.offsetWidth * 0.15 || 100);
    
    if (Math.abs(dragPosition) > threshold) {
      if (dragPosition > 0) {
        goToPrevious();
      } else {
        goToNext();
      }
    }
    
    // Reset drag position
    setDragPosition(0);
    startAutoSlide();
  };

  // Optimized animation variants with reduced complexity
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? '100%' : '-100%',
      opacity: 0.5,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction > 0 ? '-100%' : '100%',
      opacity: 0.5,
    }),
  };

  const contentVariants = {
    enter: (direction) => ({
      y: 20,
      opacity: 0,
    }),
    center: {
      y: 0,
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.08,
        duration: 0.4
      }
    },
    exit: (direction) => ({
      y: -20,
      opacity: 0,
      transition: {
        when: "afterChildren",
        staggerChildren: 0.05,
        staggerDirection: -1,
        duration: 0.3
      }
    })
  };

  const itemVariants = {
    hidden: { y: 15, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.4 }
    },
    exit: { 
      y: -15, 
      opacity: 0,
      transition: { duration: 0.3 }
    }
  };

  return (
    <div 
      className="relative w-full h-screen overflow-hidden bg-black"
      ref={containerRef}
      onMouseDown={handleDragStart}
      onMouseMove={handleDragMove}
      onMouseUp={handleDragEnd}
      onMouseLeave={handleDragEnd}
      onTouchStart={handleDragStart}
      onTouchMove={handleDragMove}
      onTouchEnd={handleDragEnd}
    >
      {/* Background layer for transitions */}
      <div
        className="absolute inset-0 bg-cover bg-center z-10 transition-opacity duration-500"
        style={{
          backgroundImage: `url(${slides[previousSlide].background})`,
          backgroundSize: 'cover',
          opacity: isDragging ? 0.5 : 0,
        }}
      />
      
      {/* Main slide background */}
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          className="absolute inset-0 bg-cover bg-center z-20"
          style={{
            backgroundImage: `url(${slides[currentSlide].background})`,
            backgroundSize: 'cover',
          }}
          key={`slide-${currentSlide}`}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate={isDragging ? { x: dragPosition } : "center"}
          exit="exit"
          transition={{
            x: { type: "tween", duration: 0.6, ease: "easeInOut" },
            opacity: { duration: 0.4 }
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          className="relative z-30 text-white text-left p-8 md:p-16 lg:p-24 top-[30%] max-w-2xl"
          key={`content-${currentSlide}`}
          custom={direction}
          variants={contentVariants}
          initial="enter"
          animate="center"
          exit="exit"
        >
          <motion.span 
            className="inline-block bg-red-600 text-white text-sm md:text-base font-semibold uppercase tracking-wider py-1 px-3 mb-4 rounded-sm"
            variants={itemVariants}
          >
            {slides[currentSlide].label}
          </motion.span>
          
          <motion.h1 
            className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 drop-shadow-lg"
            variants={itemVariants}
          >
            {slides[currentSlide].title}
          </motion.h1>
          
           <motion.p 
            className="text-base md:text-xl mb-8 leading-relaxed opacity-90 drop-shadow max-w-xl"
            variants={itemVariants}
          >
            {slides[currentSlide].subtitle}
          </motion.p>
          
<motion.button 
  className="bg-red-600 hover:bg-red-700 text-white border-none py-3 px-8 text-base font-medium rounded-sm transition-all duration-300 hover:scale-105 hover:shadow-lg relative overflow-hidden group"
  variants={itemVariants}
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.98 }}
  onClick={() => document.getElementById('products').scrollIntoView({ behavior: 'smooth' })}
>
  <span className="relative z-10">{slides[currentSlide].buttonText}</span>
  <span className="absolute top-0 left-0 w-0 h-full bg-white/20 transform -skew-x-12 group-hover:w-full transition-all duration-300"></span>
</motion.button>
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      <div className="hidden md:block">
        <button 
          onClick={goToPrevious} 
          className="absolute left-6 top-1/2 transform -translate-y-1/2 z-40 bg-black/20 hover:bg-black/40 text-white w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm focus:outline-none transition-transform duration-200 hover:scale-110"
          disabled={isAnimating}
          aria-label="Previous slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button 
          onClick={goToNext} 
          className="absolute right-6 top-1/2 transform -translate-y-1/2 z-40 bg-black/20 hover:bg-black/40 text-white w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm focus:outline-none transition-transform duration-200 hover:scale-110"
          disabled={isAnimating}
          aria-label="Next slide"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Pagination */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-2 z-40">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-red-600' : 'bg-white/30 hover:bg-white/60'
            }`}
            style={{ width: index === currentSlide ? 24 : 8 }}
            onClick={() => handleSlideChange(index)}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-40">
        <div 
          ref={progressRef}
          className="h-full bg-red-600 origin-left transition-width"
        />
      </div>

      {/* Slide counter */}
      <div className="absolute bottom-8 right-8 text-white/80 font-medium z-40 hidden md:flex items-center gap-2">
        <span className="text-2xl text-red-600 font-bold">{currentSlide + 1}</span>
        <span className="text-white/60">/</span>
        <span className="text-sm text-white/60">{slides.length}</span>
      </div>
    </div>
  );
};

export default Hero;