// Load.jsx
import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const loadingData = [
  {
    title: "Loading Area for Wood pellet jumbo bags Export by PT. Buana Indo Prima",
    description: "loading area where PT. Buana Indo Prima prepares Wood pellet jumbo bags for export. Bulk bags are neatly arranged and handled using a forklift before shipment.",
    image: "/image/1.JPG",
  },
  {
    title: "Shipping to South Korea ",
    description: "At PT. Buana Indo Prima, we ensure every shipment meets international standards for clean, efficient, and on time. Another step forward in connecting Indonesia’s resources with the world.",
    image: "/image/18.JPG",
  },
  {
    title: "Another container secured. Another milestone reached.",
    description: "We proudly continue our commitment to deliver high-quality charcoal and briquette products to global markets. At PT. Buana Indo Prima, we don’t just export we build trust through consistency, quality, and professionalism.",
    image: "/image/6.JPG",
  },
  {
    title: "Efficiency in motion. Our Stock",
    description: "At PT. Buana Indo Prima, operational excellence begins at the ground level. With every forklift movement, we ensure each bulk bag is handled with care, precision, and readiness for global delivery.",
    image: "/image/2.JPG",
  },
];

const Load = () => {
  // Animation controls
  const headerControls = useAnimation();
  const itemControls = useAnimation();

  // In-view hooks
  const [headerRef, headerInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [itemsRef, itemsInView] = useInView({ threshold: 0.2, triggerOnce: true });

  useEffect(() => {
    if (headerInView) {
      headerControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" },
      });
    }

    if (itemsInView) {
      itemControls.start((i) => ({
        opacity: 1,
        x: i % 2 === 0 ? 0 : 0, // Reset x untuk menghindari konflik flex-row-reverse
        transition: {
          duration: 0.7,
          delay: i * 0.3,
          ease: "easeOut",
        },
      }));
    }
  }, [headerInView, itemsInView, headerControls, itemControls]);

  return (
    <section className="bg-gradient-to-b from-white via-[#f9f9f9] to-white py-24 px-6 lg:px-20">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: -30 }}
          animate={headerControls}
          className="mb-16 text-center"
        >
          <h3 className="text-red-600 font-bold text-lg uppercase tracking-wide">Portfolio</h3>
          <h2 className="text-blue-900 text-4xl font-extrabold leading-tight">
            Container Loading Documentation
          </h2>
        </motion.div>

        <div className="flex flex-col gap-24" ref={itemsRef}>
          {loadingData.map((item, index) => (
            <motion.div
              key={index}
              custom={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }} // Slide dari kiri/kanan berdasarkan index
              animate={itemControls}
              className={`flex flex-col-reverse lg:flex-row ${
                index % 2 !== 0 ? "lg:flex-row-reverse" : ""
              } items-center gap-12`}
            >
              <motion.div
                className="w-full lg:w-1/2"
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
                  transition: { duration: 0.4, ease: "easeOut" },
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="rounded-2xl shadow-lg w-full h-auto object-cover"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/api/placeholder/800/600";
                  }}
                />
              </motion.div>
              <motion.div
                className="w-full lg:w-1/2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.5, delay: 0.2 } }}
                whileHover={{
                  y: -5,
                  transition: { duration: 0.3, ease: "easeOut" },
                }}
              >
                <h3 className="text-3xl font-bold text-blue-900 mb-4">{item.title}</h3>
                <p className="text-gray-700 text-lg leading-relaxed">{item.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Load;