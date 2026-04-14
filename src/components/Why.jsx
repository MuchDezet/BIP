import React, { useEffect } from 'react';
import { FaGlobe, FaHandshake, FaLeaf, FaCheckCircle } from 'react-icons/fa';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Why = () => {
  // English content by default
  const title = "WHY CHOOSE PT. BUANA INDO PRIMA?";
  const subtitle = "Our Key Advantages";
  const description = "Partner with PT. Buana Indo Prima for reliable trade solutions. Discover why our quality, sustainability, and global network make us the best choice for your business.";
  
  const advantages = [
    {
      icon: <FaCheckCircle size={40} key="check" />,
      title: "Quality Assurance",
      description: "Every product we trade meets international standards to ensure customer satisfaction."
    },
    {
      icon: <FaLeaf size={40} key="leaf" />,
      title: "Sustainable Practices",
      description: "Our operations are committed to environmental preservation and responsible sourcing."
    },
    {
      icon: <FaGlobe size={40} key="globe" />,
      title: "Global Reach",
      description: "With a vast network, we facilitate seamless trade across continents."
    },
    {
      icon: <FaHandshake size={40} key="handshake" />,
      title: "Customer Commitment",
      description: "We prioritize understanding and fulfilling the unique needs of our clients, fostering lasting partnerships."
    }
  ];

  // Animation for the title section
  const titleControls = useAnimation();
  const [titleRef, titleInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  // Animation for the image
  const imageControls = useAnimation();
  const [imageRef, imageInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  // Animation for advantages
  const advantageControls = useAnimation();
  const [advantageRef, advantageInView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  useEffect(() => {
    if (titleInView) {
      titleControls.start({
        y: 0,
        opacity: 1,
        transition: { duration: 0.8, ease: "easeOut" }
      });
    }
    
    if (imageInView) {
      imageControls.start({
        scale: 1,
        opacity: 1,
        transition: { duration: 1, ease: "easeOut" }
      });
    }
    
    if (advantageInView) {
      advantageControls.start(i => ({
        y: 0,
        opacity: 1,
        transition: { 
          duration: 0.5, 
          delay: i * 0.2,
          ease: "easeOut" 
        }
      }));
    }
  }, [titleInView, imageInView, advantageInView, titleControls, imageControls, advantageControls]);

  return (
    <div className="bg-white mt-12 lg:mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side: Animated Image */}
          <motion.div 
            className="lg:w-1/2 w-full -ml-4 lg:-ml-6"
            ref={imageRef}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={imageControls}
          >
            <div className="aspect-square overflow-hidden shadow-lg">
              <img 
                src="/Images/why.jpg" 
                alt="PT. Buana Indo Prima Logistics Services"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "/api/placeholder/800/800";
                }}
              />
            </div>
          </motion.div>
          
          {/* Right side: Animated Content */}
          <div className="lg:w-1/2 w-full flex flex-col justify-between">
            <motion.div 
              className="mb-8"
              ref={titleRef}
              initial={{ y: 50, opacity: 0 }}
              animate={titleControls}
            >
              <h1 className="text-red-700 font-bold text-2xl">{title}</h1>
              <h2 className="text-blue-900 text-5xl font-bold mt-3 mb-5">{subtitle}</h2>
              
              <p className="text-gray-700 mb-8 text-xl">
                {description}
              </p>
            </motion.div>
            
            <div 
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
              ref={advantageRef}
            >
              {advantages.map((advantage, index) => (
                <motion.div 
                  key={index} 
                  className="flex items-start"
                  custom={index}
                  initial={{ y: 50, opacity: 0 }}
                  animate={advantageControls}
                >
                  <motion.div 
                    className="text-red-700 mr-5 mt-2 flex-shrink-0"
                    whileHover={{ 
                      rotate: 360,
                      scale: 1.2,
                      transition: { duration: 0.8 }
                    }}
                  >
                    {advantage.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-blue-900 text-2xl font-bold mb-2">{advantage.title}</h3>
                    <p className="text-gray-600 text-lg">{advantage.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Why;