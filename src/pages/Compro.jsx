import React, { useState, useEffect, useRef } from 'react';
import { 
  FaGlobeAsia, 
  FaShip, 
  FaAward, 
  FaHandshake, 
  FaBuilding, 
  FaHistory, 
  FaUsers, 
  FaChartLine
} from 'react-icons/fa';
import { motion, useAnimation, useScroll, useTransform } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const Compro = () => {
  // State for animated counter
  const [counters, setCounters] = useState({
    years: 0,
    countries: 0,
    clients: 0,
    products: 0
  });
  
  // Parallax effect for header
  const headerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: headerRef,
    offset: ["start start", "end start"]
  });
  
  const headerY = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);
  
  // Enhanced company features with more detailed information
  const companyFeatures = [
    {
      icon: <FaGlobeAsia size={40} />,
      title: "Global Market Access",
      description: "Connecting Indonesian products to international markets across 30+ countries in Asia, Europe, America, and Australia with reliable end-to-end logistics solutions.",
      stats: "30+ Countries Served"
    },
    {
      icon: <FaShip size={40} />,
      title: "Export Excellence",
      description: "Over 15 years of specialized expertise in international trade regulations, customs procedures, and smart export solutions for agricultural products and manufactured goods.",
      stats: "500+ Successful Shipments Annually"
    },
    {
      icon: <FaAward size={40} />,
      title: "Premium Quality Assurance",
      description: "Rigorous quality control processes ensuring all exported products meet international standards, including ISO 9001, HACCP, and market-specific certifications.",
      stats: "99.8% Quality Approval Rate"
    },
    {
      icon: <FaHandshake size={40} />,
      title: "Strategic Partnerships",
      description: "Creating unique collaborative networks with producers, logistics providers, and international buyers to deliver customized supply chain solutions optimized for each market.",
      stats: "150+ Active Partners"
    }
  ];

  // Additional company information sections
  const companyHistory = [
    { year: "2008", event: "Foundation of PT BUANA INDO PRIMA" },
    { year: "2012", event: "Expansion into agricultural exports with first major international contracts" },
    { year: "2015", event: "Establishment of dedicated logistics center in Surabaya" },
    { year: "2018", event: "Achieved certification for international quality standards" },
    { year: "2021", event: "Expanded operations to cover all major Indonesian islands" },
    { year: "2023", event: "Launch of digital tracking system for export shipments" }
  ];
  
  const companyStats = [
    { value: 15, label: "Years Experience", icon: <FaHistory /> },
    { value: 37, label: "Export Countries", icon: <FaGlobeAsia /> },
    { value: 250, label: "Satisfied Clients", icon: <FaUsers /> },
    { value: 1200, label: "Products Exported", icon: <FaChartLine /> }
  ];

  // Animation controls
  const titleControls = useAnimation();
  const [titleRef, titleInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const imageControls = useAnimation();
  const [imageRef, imageInView] = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  const featureControls = useAnimation();
  const [featureRef, featureInView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });
  
  const statsControls = useAnimation();
  const [statsRef, statsInView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });
  
  const historyControls = useAnimation();
  const [historyRef, historyInView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });
  
  const facilitiesControls = useAnimation();
  const [facilitiesRef, facilitiesInView] = useInView({
    threshold: 0.2,
    triggerOnce: true
  });

  // Animated counter effect
  useEffect(() => {
    if (statsInView) {
      const duration = 2000; // ms
      const interval = 50; // ms
      
      companyStats.forEach(stat => {
        const steps = duration / interval;
        const increment = stat.value / steps;
        let current = 0;
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.value) {
            clearInterval(timer);
            current = stat.value;
          }
          
          setCounters(prev => ({
            ...prev,
            [stat.label.toLowerCase().split(' ')[0]]: Math.floor(current)
          }));
        }, interval);
      });
      
      statsControls.start(i => ({
        scale: [0.8, 1.1, 1],
        opacity: [0, 1, 1],
        transition: { 
          duration: 0.8, 
          delay: i * 0.2,
          ease: "easeOut" 
        }
      }));
    }
  }, [statsInView, statsControls]);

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
    
    if (featureInView) {
      featureControls.start(i => ({
        y: 0,
        opacity: 1,
        transition: { 
          duration: 0.5, 
          delay: i * 0.2,
          ease: "easeOut" 
        }
      }));
    }
    
    if (historyInView) {
      historyControls.start({
        opacity: 1,
        transition: { duration: 0.8 }
      });
    }
    
    if (facilitiesInView) {
      facilitiesControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8 }
      });
    }
  }, [
    titleInView, 
    imageInView, 
    featureInView, 
    historyInView,
    facilitiesInView,
    titleControls, 
    imageControls, 
    featureControls,
    historyControls,
    facilitiesControls
  ]);

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Parallax Header Banner Section with Dynamic Background */}
      <div ref={headerRef} className="relative w-full h-64 sm:h-80 md:h-96 flex items-center overflow-hidden mt-16 pt-12">
        {/* Parallax background */}
        <motion.div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("./Images/fot.png")',
            y: headerY,
            opacity: headerOpacity
          }}
        >
          {/* Gradient overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 via-blue-800/60 to-transparent"></div>
        </motion.div>
        
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 z-10 relative">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="max-w-full sm:max-w-2xl"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
             PT Buana Indo Prima 
            </h1>
            
            <div className="h-1 w-20 sm:w-32 bg-red-600 mb-4 sm:mb-6"></div>
            
            <p className="text-white text-base sm:text-lg md:text-xl mb-6 sm:mb-8 font-light">
              A premier Indonesian export company connecting local excellence with global markets since 2008
            </p>
            
            <div className="flex items-center text-white text-sm sm:text-base md:text-lg">
              <a href="#" className="hover:text-red-300 transition duration-300">Home</a>
              <span className="mx-2">/</span>
              <span>About PT BIP</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Main Content Section with Asymmetric Layout */}
      <div className="bg-white relative">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/2 sm:w-1/3 h-64 sm:h-96 bg-blue-50 -z-10 clip-polygon hidden sm:block"></div>
        <div className="absolute bottom-0 left-0 w-1/2 sm:w-1/4 h-48 sm:h-64 bg-red-50 -z-10 rounded-tr-full hidden sm:block"></div>
        
        <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-16 py-12 sm:py-16">
          {/* Company overview with asymmetric layout */}
          <div className="flex flex-col lg:flex-row items-start gap-8 sm:gap-12 relative">  
            {/* Left side: Content with decorative elements */}
            <div className="lg:w-1/2 w-full flex flex-col justify-between relative z-10">
              <motion.div 
                className="mb-6 sm:mb-8"
                ref={titleRef}
                initial={{ y: 50, opacity: 0 }}
                animate={titleControls}
              >
                <div className="inline-block px-3 sm:px-4 py-1 bg-red-50 text-red-700 font-bold rounded-full text-sm sm:text-base mb-2">GLOBAL EXPORT EXPERTS</div>
                <h2 className="text-blue-900 text-3xl sm:text-4xl md:text-5xl font-bold mt-2 sm:mt-3 mb-4 sm:mb-6">Who We Are</h2>
                
                <div className="h-1 w-16 sm:w-20 bg-red-600 mb-6 sm:mb-8"></div>
                
                <p className="text-gray-800 mb-4 sm:mb-6 text-base sm:text-lg md:text-xl leading-relaxed">
                  Exporting is not a new field to the team at <span className="font-semibold">PT Buana Indo Prima </span>. 
                  With deep roots in international trade, we've established ourselves as Indonesia's premier export facilitator.
                </p>
                
                <p className="text-gray-700 mb-4 sm:mb-6 text-base sm:text-lg md:text-xl leading-relaxed">
                  We are a well-known and experienced provider of smart export solutions
                  including <span className="text-blue-800 font-medium">agricultural products</span>, 
                  <span className="text-blue-800 font-medium"> manufactured goods</span>, 
                  <span className="text-blue-800 font-medium"> raw materials</span>, 
                  with comprehensive services spanning domestic logistics, strategic sourcing, and state-of-the-art
                  storage and warehousing facilities.
                </p>
                
                <p className="text-gray-700 mb-6 sm:mb-8 text-base sm:text-lg md:text-xl leading-relaxed">
                  Having served the export and storage needs of diverse clients for over 
                  <span className="text-red-600 font-semibold"> 15 years</span>, PT BIP is dedicated to creating 
                  unique partnerships and delivering customized logistic solutions tailored to each client's specific 
                  requirements. We look forward to becoming an integral part of your international success story.
                </p>
                
                {/* CEO Quote */}
                <div className="border-l-4 border-red-600 pl-4 sm:pl-6 py-2 sm:py-4 my-6 sm:my-8 bg-gray-50">
                  <p className="text-gray-700 italic text-sm sm:text-base md:text-lg">
                    "Our mission is to bridge the gap between Indonesia's exceptional products and the global market, 
                    creating prosperity for our partners and showcasing Indonesian excellence worldwide."
                  </p>
                  <p className="text-blue-800 font-semibold mt-2 text-sm sm:text-base">— Indawati Soegianto , CEO</p>
                </div>
              </motion.div>
            </div>
            
            {/* Right side: Staggered Image Gallery */}
            <motion.div 
              className="lg:w-1/2 w-full relative lg:mt-16"
              ref={imageRef}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={imageControls}
            >
              <div className="relative h-full">
                {/* Main image */}
                <div className="shadow-xl rounded-lg overflow-hidden z-20 relative">
                  <img 
                    src="/image/1.JPG" 
                    alt="PT. Berlian Internasional Perkasa Team"
                    className="w-full object-cover rounded-lg"
                    style={{ minHeight: "300px", maxHeight: "460px" }}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/api/placeholder/600/460";
                    }}
                  />
                  {/* Overlay with company tagline */}
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-900/90 to-transparent p-4 sm:p-6">
                    <h3 className="text-white text-lg sm:text-xl md:text-2xl font-bold">Connecting Indonesia to the World</h3>
                    <p className="text-white/80 text-sm sm:text-base">Excellence in global trade since 2008</p>
                  </div>
                </div>
                
                {/* Floating accent images */}
                <motion.div 
                  className="absolute -bottom-32 sm:-bottom-60 -right-20 sm:-right-32 w-40 sm:w-60 h-40 sm:h-60"
                  initial={{ x: 100, y: 100, opacity: 0 }}
                  animate={{ x: 0, y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                >
                  <img 
                    src="/Images/load.png" 
                    alt="Export Products"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = "/api/placeholder/200/200";
                    }}
                  />
                </motion.div>
                
                {/* Repositioned badge */}
                <motion.div 
                  className="absolute top-[-30px] sm:top-[-40px] left-1/2 transform -translate-x-1/2 w-24 sm:w-32 h-24 sm:h-32 rounded-full overflow-hidden shadow-lg border-4 border-white z-30 bg-red-600 flex items-center justify-center"
                  initial={{ y: -50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                >
                  <div className="text-center text-white">
                    <div className="text-lg sm:text-2xl font-bold">LOADING</div>
                    <div className="text-xs sm:text-sm">PROCESS</div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
          
          {/* Animated Stats Counter Section */}
          <div 
            className="my-16 sm:my-20 md:my-24 relative z-10"
            ref={statsRef}
          >
            <div className="absolute inset-0 bg-blue-900 rounded-2xl -z-10 transform -skew-y-2"></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 p-8 sm:p-10 md:p-12">
              {companyStats.map((stat, index) => (
                <motion.div
                  key={index}
                  custom={index}
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={statsControls}
                  className="text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 sm:w-14 md:w-16 h-12 sm:h-14 md:h-16 rounded-full bg-white text-blue-700 mb-3 sm:mb-4 shadow-lg">
                    {stat.icon}
                  </div>
                  <div className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-1 sm:mb-2">
                    {counters[stat.label.toLowerCase().split(' ')[0]] || 0}+
                  </div>
                  <div className="text-blue-200 text-sm sm:text-base">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Features Section with Side Border Design */}
          <div 
            className="my-16 sm:my-20 md:my-24"
            ref={featureRef}
          >
            <div className="text-center mb-12 sm:mb-16">
              <h2 className="text-blue-900 text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">Our Core Strengths</h2>
              <div className="h-1 w-16 sm:w-20 bg-red-600 mx-auto mb-4 sm:mb-6"></div>
              <p className="text-gray-700 text-base sm:text-lg md:text-xl max-w-full sm:max-w-3xl mx-auto">
                Building on decades of experience and industry knowledge, we've developed key capabilities
                that position PT Berlian Internasional Perkasa as Indonesia's leading export specialist.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12">
              {companyFeatures.map((feature, index) => (
                <motion.div 
                  key={index}
                  custom={index}
                  initial={{ y: 50, opacity: 0 }}
                  animate={featureControls}
                  className="flex border-l-4 border-red-600 pl-4 sm:pl-6 py-4 sm:py-6 hover:bg-gray-50 transition-all duration-300 group"
                >
                  <motion.div 
                    className="text-red-700 mr-4 sm:mr-5 flex-shrink-0 transform group-hover:scale-110 transition-transform duration-300"
                  >
                    {feature.icon}
                  </motion.div>
                  <div>
                    <h3 className="text-blue-900 text-lg sm:text-xl md:text-2xl font-bold mb-2 sm:mb-3"> {feature.title}</h3>
                    <p className="text-gray-700 text-sm sm:text-base md:text-lg mb-2 sm:mb-3">{feature.description}</p>
                    <div className="text-xs sm:text-sm font-semibold text-blue-700 bg-blue-50 inline-block px-2 sm:px-3 py-1 rounded-full">
                      {feature.stats}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          {/* Company Timeline with Horizontal Scroll */}
         <motion.div
  className="my-16 sm:my-20 md:my-24"
  ref={historyRef}
  initial={{ opacity: 0 }}
  animate={historyControls}
>
  <h2 className="text-blue-900 text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-center">Our Journey</h2>
  <div className="h-1 w-16 sm:w-20 bg-red-600 mb-8 sm:mb-12 mx-auto"></div>

  <div className="relative">
    {/* Timeline for Desktop: Horizontal Scroll */}
    <div className="hidden lg:flex overflow-x-auto pb-8 pt-4 space-x-12 no-scrollbar">
      <div className="absolute left-0 right-0 h-1 bg-gray-200 top-10"></div>
      {companyHistory.map((item, index) => (
        <motion.div
          key={index}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.2, duration: 0.5 }}
          className="flex-shrink-0 w-64 text-center relative"
        >
          <div className="absolute left-1/2 transform -translate-x-1/2 -top-8">
            <div className="w-6 h-6 rounded-full bg-red-500 border-4 border-white shadow-md"></div>
          </div>
          <div className="pt-8">
            <div className="text-xl font-bold text-blue-800 mb-2">{item.year}</div>
            <p className="text-gray-700 text-base">{item.event}</p>
          </div>
        </motion.div>
      ))}
    </div>

    {/* Timeline for Mobile and Tablet: Vertical Layout */}
    <div className="lg:hidden flex flex-col space-y-8 px-4">
      {companyHistory.map((item, index) => (
        <motion.div
          key={index}
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: index * 0.15, duration: 0.4 }}
          className="relative pl-8"
        >
          {/* Vertical line and dot */}
          <div className="absolute left-3 top-0 bottom-0 w-1 bg-gray-200"></div>
          <div className="absolute left-1.5 top-1.5 w-4 h-4 rounded-full bg-red-500 border-2 border-white"></div>
          
          {/* Content */}
          <div className="text-lg font-bold text-blue-800 mb-1">{item.year}</div>
          <p className="text-gray-700 text-sm sm:text-base">{item.event}</p>
        </motion.div>
      ))}
    </div>
  </div>
</motion.div>
          
          {/* Vision and Mission with Diagonal Design */}
          <div className="my-16 sm:my-20 md:my-24 grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 relative">
            {/* Diagonal background accent */}
            <div className="absolute inset-0 bg-gray-50 transform -skew-y-3 -z-10 rounded-3xl"></div>
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-8 sm:p-10 md:p-12"
            >
              <div className="flex items-center mb-4 sm:mb-6">
                <FaBuilding className="text-red-500 mr-2 sm:mr-3" size={24} />
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-800">Our Vision</h3>
              </div>
              <div className="h-1 w-12 sm:w-16 bg-red-500 mb-4 sm:mb-6"></div>
              <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                To become the leading export company from Indonesia, connecting local products with global markets
                while maintaining the highest standards of quality and service excellence. We aim to be recognized
                as Indonesia's premier international trade facilitator, known for reliability, innovation, and 
                deep market expertise across key global regions.
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="p-8 sm:p-10 md:p-12"
            >
              <div className="flex items-center mb-4 sm:mb-6">
                <FaUsers className="text-red-500 mr-2 sm:mr-3" size={24} />
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-blue-800">Our Mission</h3>
              </div>
              <div className="h-1 w-12 sm:w-16 bg-red-500 mb-4 sm:mb-6"></div>
              <p className="text-gray-700 text-sm sm:text-base md:text-lg leading-relaxed">
                To empower local producers by providing efficient export solutions, delivering exceptional value
                to our customers, and contributing to sustainable economic development. Through strategic partnerships, 
                advanced logistics systems, and deep market knowledge, we create export pathways that maximize 
                value for Indonesian products in competitive global markets.
              </p>
            </motion.div>
          </div>
          
          {/* Facilities Section with Hexagonal Grid Layout */}
          <motion.div
            ref={facilitiesRef}
            initial={{ opacity: 0, y: 30 }}
            animate={facilitiesControls}
            className="my-16 sm:my-20 md:my-24"
          >
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-800 mb-3 sm:mb-4 text-center">Our Facilities</h3>
            <div className="h-1 w-16 sm:w-20 bg-red-500 mx-auto mb-6 sm:mb-8"></div>
            <p className="text-gray-700 mb-12 sm:mb-16 text-base sm:text-lg md:text-xl text-center max-w-full sm:max-w-4xl mx-auto">
              We have integrated manufacturing capabilities with strategically located on-site facilities that ensure
              the highest quality standards for all our export products. Our state-of-the-art warehousing
              and logistics centers optimize the supply chain from production to international delivery.
            </p>
            
            {/* Hexagonal Grid Layout for Facilities */}
            <div className="flex flex-wrap justify-center max-w-full sm:max-w-6xl mx-auto">
              <div className="w-full sm:w-1/2 md:w-1/3 px-3 sm:px-4 mb-12 sm:mb-16">
                <div className="relative">
                  <div className="hexagon mx-auto">
                    <img 
                      src="/image/10.JPG" 
                      alt="Warehousing Facility"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/300/300";
                        e.target.alt = "Warehousing Facility Placeholder";
                      }}
                    />
                  </div>
                  <div className="text-center mt-4 sm:mt-6">
                    <h4 className="text-blue-800 font-bold text-lg sm:text-xl md:text-2xl">Advanced Warehousing</h4>
                    <p className="text-gray-600 mt-2 text-sm sm:text-base">
                      Climate-controlled storage solutions spanning 15,000m² with specialized zones for agricultural, 
                      manufactured, and temperature-sensitive products
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="w-full sm:w-1/2 md:w-1/3 px-3 sm:px-4 mb-12 sm:mb-16 sm:-mt-10 md:-mt-20">
                <div className="relative">
                  <div className="hexagon mx-auto">
                    <img 
                      src="/image/3.JPG" 
                      alt="Processing Facility"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/300/300";
                        e.target.alt = "Processing Facility Placeholder";
                      }}
                    />
                  </div>
                  <div className="text-center mt-4 sm:mt-6">
                    <h4 className="text-blue-800 font-bold text-lg sm:text-xl md:text-2xl">Quality Processing</h4>
                    <p className="text-gray-600 mt-2 text-sm sm:text-base">
                      ISO-certified processing facilities with advanced quality control systems ensuring all exports
                      meet international regulatory standards and market-specific requirements
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="w-full sm:w-1/2 md:w-1/3 px-3 sm:px-4 mb-12 sm:mb-16">
                <div className="relative">
                  <div className="hexagon mx-auto">
                    <img 
                      src="/image/8.JPG" 
                      alt="Logistics Center"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/300/300";
                        e.target.alt = "Logistics Center Placeholder";
                      }}
                    />
                  </div>
                  <div className="text-center mt-4 sm:mt-6">
                    <h4 className="text-blue-800 font-bold text-lg sm:text-xl md:text-2xl">Integrated Logistics</h4>
                    <p className="text-gray-600 mt-2 text-sm sm:text-base">
                      Strategically located shipping and logistics centers with direct access to major ports and
                      digital tracking systems for real-time shipment monitoring
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="w-full sm:w-1/2 md:w-1/3 px-3 sm:px-4 mb-12 sm:mb-16 sm:-mt-10 md:-mt-20">
                <div className="relative">
                  <div className="hexagon mx-auto">
                    <img 
                      src="/image/18.JPG" 
                      alt="Research Center"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/300/300";
                        e.target.alt = "Research Center Placeholder";
                      }}
                    />
                  </div>
                  <div className="text-center mt-4 sm:mt-6">
                    <h4 className="text-blue-800 font-bold text-lg sm:text-xl md:text-2xl">Delivery Process</h4>
                    <p className="text-gray-600 mt-2 text-sm sm:text-base">
                      We carry out the delivery process very carefully and prioritize the quality of 
                      the expedition which is very reliable, upholding customer satisfaction
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="w-full sm:w-1/2 md:w-1/3 px-3 sm:px-4 mb-8 sm:mb-12">
                <div className="relative">
                  <div className="hexagon mx-auto">
                    <img 
                      src="/image/17.JPG" 
                      alt="Training Center"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = "/api/placeholder/300/300";
                        e.target.alt = "Training Center Placeholder";
                      }}
                    />
                  </div>
                  <div className="text-center mt-4 sm:mt-6">
                    <h4 className="text-blue-800 font-bold text-lg sm:text-xl md:text-2xl">Export</h4>
                    <p className="text-gray-600 mt-2 text-sm sm:text-base"></p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Add custom CSS for hexagonal layout and clip path */}
      <style jsx>{`
        .clip-polygon {
          clip-path: polygon(0 0, 100% 0, 100% 80%, 80% 100%, 0 100%);
        }
        
        .hexagon {
          position: relative;
          width: 200px;
          height: 200px;
          background-color: #f3f4f6;
          clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
          overflow: hidden;
          transition: transform 0.3s ease;
        }
        
        @media (min-width: 640px) {
          .hexagon {
            width: 250px;
            height: 250px;
          }
        }
        
        .hexagon:hover {
          transform: scale(1.05);
        }
        
        /* Hide scrollbar but keep functionality */
        .no-scrollbar {
          -ms-overflow-style: none;  /* IE and Edge */
          scrollbar-width: none;  /* Firefox */
        }
        
        .no-scrollbar::-webkit-scrollbar {
          display: none;  /* Chrome, Safari and Opera */
        }
      `}</style>
    </div>
  );
};

export default Compro;