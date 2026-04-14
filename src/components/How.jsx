import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const How = () => {
  // English content by default
  const title = "Our Process";
  const subtitle = "How We Work";
  const description = "A simplified export flow designed for efficiency and clarity from start to finish.";
  
  const exportSteps = [
    {
      step: "Inquiry & Quotation",
      description: "We receive your request and respond with a detailed quotation including pricing, product specs, and terms."
    },
    {
      step: "Agreement & Production",
      description: "Once the contract is confirmed, we begin production and ensure all items meet the agreed standards."
    },
    {
      step: "Documents & Booking",
      description: "We prepare export documents and arrange shipment through our trusted freight partners."
    },
    {
      step: "Shipping & Payment",
      description: "Goods are shipped. Final payment is completed, and documents are sent to the buyer."
    }
  ];

  // Animation controls
  const titleControls = useAnimation();
  const stepsControls = useAnimation();
  const videoControls = useAnimation();

  // In-view hooks
  const [titleRef, titleInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [stepsRef, stepsInView] = useInView({ threshold: 0.2, triggerOnce: true });
  const [videoRef, videoInView] = useInView({ threshold: 0.3, triggerOnce: true });

  useEffect(() => {
    if (titleInView) {
      titleControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeInOut" },
      });
    }

    if (stepsInView) {
      stepsControls.start((i) => ({
        opacity: 1,
        x: 0,
        transition: {
          duration: 0.6,
          delay: i * 0.3,
          ease: "easeOut",
          type: "spring",
          stiffness: 80,
        },
      }));
    }

    if (videoInView) {
      videoControls.start({
        opacity: 1,
        scale: 1,
        rotateX: 0,
        transition: { duration: 1, ease: "easeOut" },
      });
    }
  }, [titleInView, stepsInView, videoInView, titleControls, stepsControls, videoControls]);

  return (
    <div className="bg-white mt-12 lg:mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row items-start gap-12">
          {/* Left: Steps */}
          <div className="lg:w-1/2 w-full">
            <motion.div
              ref={titleRef}
              initial={{ opacity: 0, y: -30 }}
              animate={titleControls}
              className="mb-6"
            >
              <h3 className="text-red-700 font-bold text-xl uppercase">{title}</h3>
              <h2 className="text-blue-900 text-4xl font-bold mt-2 mb-4">{subtitle}</h2>
              <p className="text-gray-700 mb-8 text-lg">
                {description}
              </p>
            </motion.div>

            <div className="space-y-6" ref={stepsRef}>
              {exportSteps.map((item, index) => (
                <motion.div
                  key={index}
                  className="flex items-start"
                  custom={index}
                  initial={{ opacity: 0, x: -50 }}
                  animate={stepsControls}
                  whileHover={{
                    scale: 1.02,
                    transition: { duration: 0.3, ease: "easeInOut" },
                  }}
                >
                  <div className="text-red-700 font-extrabold text-2xl mr-4 mt-1 w-6">
                    {index + 1}.
                  </div>
                  <div>
                    <h3 className="text-blue-900 text-xl font-bold mb-1">{item.step}</h3>
                    <p className="text-gray-600 text-base">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Video */}
          <div className="lg:w-1/2 w-full self-start pt-[135px]">
            <motion.div
              ref={videoRef}
              initial={{ opacity: 0, scale: 0.9, rotateX: 15 }}
              animate={videoControls}
              className="aspect-video w-full rounded-xl overflow-hidden shadow-lg border border-gray-200"
              whileHover={{
                scale: 1.02,
                boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
                transition: { duration: 0.4, ease: "easeOut" },
              }}
            >
              <video className="w-full h-full object-cover" controls>
                <source
                  src="/Videos/how.mp4"
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default How;