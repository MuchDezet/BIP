import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaFileAlt, FaCamera, FaVideo, FaDownload } from 'react-icons/fa';

const Docs = () => {
  // Animation controls for different sections
  const heroControls = useAnimation();
  const [heroRef, heroInView] = useInView({ threshold: 0.2, triggerOnce: true });

  const photoControls = useAnimation();
  const [photoRef, photoInView] = useInView({ threshold: 0.2, triggerOnce: true });

  const videoControls = useAnimation();
  const [videoRef, videoInView] = useInView({ threshold: 0.2, triggerOnce: true });

  useEffect(() => {
    if (heroInView) {
      heroControls.start({ opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } });
    }
    if (photoInView) {
      photoControls.start((i) => ({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.6, delay: i * 0.1, ease: 'easeOut' },
      }));
    }
    if (videoInView) {
      videoControls.start({ opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } });
    }
  }, [heroInView, photoInView, videoInView, heroControls, photoControls, videoControls]);

  // Data for photos (20 images)
  const photos = [
    { src: '/image/1.JPG', alt: 'Factory Floor', caption: 'Production Reid Armstrong' },
    { src: '/image/2.JPG', alt: 'Export Goods', caption: 'Quality Export Packaging' },
    { src: '/image/3.JPG', alt: 'Logistics', caption: 'Shipping Operations' },
    { src: '/image/4.JPG', alt: 'Team Work', caption: 'Team Collaboration' },
    { src: '/image/5.JPG', alt: 'Warehouse', caption: 'Warehouse Management' },
    { src: '/image/6.JPG', alt: 'Inspection', caption: 'Quality Inspection Process' },
    { src: '/image/7.JPG', alt: 'Machinery', caption: 'Advanced Machinery' },
    { src: '/image/8.JPG', alt: 'Loading Dock', caption: 'Loading Operations' },
    { src: '/image/9.JPG', alt: 'Product Line', caption: 'Production Line' },
    { src: '/image/10.JPG', alt: 'Safety Check', caption: 'Safety Protocols' },
    { src: '/image/11.JPG', alt: 'Office Space', caption: 'Corporate Office' },
    { src: '/image/12.JPG', alt: 'Packaging', caption: 'Packaging Process' },
    { src: '/image/13.JPG', alt: 'Transport', caption: 'Transport Fleet' },
    { src: '/image/14.JPG', alt: 'Quality Team', caption: 'Quality Control Team' },
    { src: '/image/15.JPG', alt: 'Inventory', caption: 'Inventory Management' },
    { src: '/image/16.JPG', alt: 'Export Prep', caption: 'Export Preparation' },
    { src: '/image/17.JPG', alt: 'Facility Exterior', caption: 'Facility Exterior View' },
    { src: '/image/18.JPG', alt: 'Staff Training', caption: 'Staff Training Session' },
    { src: '/image/19.JPG', alt: 'Product Testing', caption: 'Product Testing Lab' },
    { src: '/image/20.JPG', alt: 'Global Reach', caption: 'Global Export Showcase' },
  ];

  // Data for single video
  const video = { src: '/Videos/how.mp4', title: 'Company Overview', description: 'A comprehensive look at PT Buana Indo Prima’s operations and global impact.' };

  return (
    <div className="min-h-screen bg-gray-50 overflow-hidden">
      {/* Hero Section */}
      <motion.section
        ref={heroRef}
        initial={{ opacity: 0, y: 50 }}
        animate={heroControls}
        className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] flex items-center justify-center bg-blue-900 text-white"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-blue-700 to-red-600 opacity-85"></div>
        <div className="relative z-10 text-center px-4 sm:px-6">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-extrabold mb-4 sm:mb-6 tracking-tight">Documentation Hub</h1>
          <div className="h-1 w-20 sm:w-24 md:w-32 bg-red-500 mx-auto mb-6 sm:mb-8 rounded-full"></div>
          <p className="text-base sm:text-lg md:text-xl lg:text-3xl max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-4xl mx-auto font-light leading-relaxed">
            Discover PT Buana Indo Prima through an extensive gallery of images and a curated video highlighting our operations, innovation, and global presence.
          </p>
        </div>
      </motion.section>

      {/* Photo Documentation Section */}
      <section ref={photoRef} className="container mx-auto px-4 sm:px-6 py-12 sm:py-16 md:py-24 relative">
        <div className="absolute top-0 left-0 w-full sm:w-1/2 h-2/3 bg-blue-50 transform -skew-y-12 -z-10 opacity-50"></div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-blue-900 mb-6 sm:mb-8 md:mb-10 text-center tracking-wide">Visual Journey</h2>
        <div className="h-1 w-16 sm:w-20 md:w-24 bg-red-600 mx-auto mb-8 sm:mb-12 md:mb-16 rounded-full"></div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
          {photos.map((photo, index) => (
            <motion.div
              key={index}
              custom={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={photoControls}
              whileHover={{ scale: 1.08, boxShadow: '0 15px 40px rgba(0, 0, 0, 0.15)' }}
              className="relative group overflow-hidden rounded-lg bg-white shadow-lg transition-all duration-300"
            >
              <div className="image-container">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-115"
                  onError={(e) => (e.target.src = 'https://via.placeholder.com/400x300')}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-4">
                <h3 className="text-white font-semibold text-sm sm:text-md md:text-lg">{photo.caption}</h3>
                <button className="mt-1 sm:mt-2 flex items-center text-xs sm:text-sm text-red-200 hover:text-red-300 transition-colors">
                  <FaDownload className="mr-1 sm:mr-2" /> Download
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Video Documentation Section */}
      <section ref={videoRef} className="bg-blue-900 py-12 sm:py-16 md:py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-800 to-red-600 opacity-25 -z-10"></div>
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 sm:mb-8 md:mb-10 text-center tracking-wide">Featured Video</h2>
          <div className="h-1 w-16 sm:w-20 md:w-24 bg-red-500 mx-auto mb-8 sm:mb-12 md:mb-16 rounded-full"></div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={videoControls}
            className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 md:gap-12"
          >
            <div className="w-full lg:w-2/3">
              <video
                controls
                className="w-full rounded-xl shadow-2xl border border-blue-800"
                onError={(e) => (e.target.src = 'https://via.placeholder.com/400x300')}
              >
                <source src={video.src} type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="w-full lg:w-1/3 text-white text-center lg:text-left">
              <h3 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 sm:mb-6">{video.title}</h3>
              <p className="text-gray-200 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed">{video.description}</p>
              <button className="flex items-center justify-center mx-auto lg:mx-0 px-4 sm:px-6 py-2 sm:py-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition duration-300 shadow-md text-sm sm:text-base">
                <FaVideo className="mr-1 sm:mr-2" /> Watch Now
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-gray-100 py-12 sm:py-16 md:py-20">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-900 mb-4 sm:mb-6 tracking-tight">Explore More</h2>
          <p className="text-gray-700 text-base sm:text-lg md:text-xl mb-6 sm:mb-10 max-w-xs sm:max-w-sm md:max-w-2xl lg:max-w-3xl mx-auto leading-relaxed">
            Dive deeper into our operations with our full documentation package or reach out for personalized insights.
          </p>
          <button className="flex items-center mx-auto px-6 sm:px-8 py-3 sm:py-4 bg-blue-900 text-white rounded-full hover:bg-blue-800 transition duration-300 shadow-lg text-base sm:text-lg font-semibold">
            <FaFileAlt className="mr-2 sm:mr-3" /> Download Full Docs
          </button>
        </div>
      </section>

      {/* Custom Styles */}
      <style jsx>{`
        .grid {
          display: grid;
        }
        .image-container {
          position: relative;
          width: 100%;
          overflow: hidden;
        }
        .image-container img {
          display: block;
          width: 100%;
          height: auto;
          object-fit: cover;
        }
        .group:hover .group-hover\\:scale-115 {
          transform: scale(1.15);
        }

        @media (max-width: 640px) {
          .grid {
            grid-template-columns: 1fr;
            gap: 1rem;
          }
          .image-container {
            height: auto;
          }
          .image-container img {
            max-width: 100%;
            height: auto;
            object-fit: cover;
          }
          .group {
            width: 100%;
            height: auto;
          }
          /* Simplify overlay for mobile */
          .group .absolute {
            opacity: 1;
            background: linear-gradient(to top, rgba(0, 0, 139, 0.8), transparent);
            padding: 0.75rem;
          }
          .group .absolute h3 {
            font-size: 0.875rem;
          }
          .group .absolute button {
            font-size: 0.75rem;
          }
          /* Adjust typography */
          h2 {
            font-size: 1.75rem;
          }
          h3 {
            font-size: 0.875rem;
          }
          p {
            font-size: 0.875rem;
          }
        }

        @media (min-width: 641px) and (max-width: 768px) {
          .grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.25rem;
          }
          .image-container {
            height: auto;
          }
          .image-container img {
            max-width: 100%;
            height: auto;
            object-fit: cover;
          }
          .group {
            width: 100%;
            height: auto;
          }
          /* Simplify overlay for tablet */
          .group .absolute {
            opacity: 1;
            background: linear-gradient(to top, rgba(0, 0, 139, 0.8), transparent);
            padding: 1rem;
          }
          .group .absolute h3 {
            font-size: 1rem;
          }
          .group .absolute button {
            font-size: 0.875rem;
          }
          /* Adjust typography */
          h2 {
            font-size: 2rem;
          }
          h3 {
            font-size: 1rem;
          }
          p {
            font-size: 1rem;
          }
        }

        @media (min-width: 769px) {
          .grid {
            gap: 1.5rem;
          }
          .image-container {
            padding-bottom: 75%; /* 4:3 aspect ratio for larger screens */
          }
          .image-container img {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
          }
        }
      `}</style>
    </div>
  );
};

export default Docs;