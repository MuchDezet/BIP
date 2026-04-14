import React, { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { motion, useAnimation } from "framer-motion";
import { useInView } from "react-intersection-observer";

const newsData = [
  {
    title: "At a glance: Trump's tariffs on China, EU and rest of the world",
    category: "Taxes",
    image: "/Images/TRUMP.jpg",
    excerpt: "On 2 April US President Donald Trump announced a sweeping set of tariffs arguing that they would allow the United States to economically flourish...",
    url: "https://www.bbc.com/news/articles/c1jxrnl9xe2o",
  },
  {
    title: "World’s first-ever global emissions tax is on the table at crunch shipping talks",
    category: "Cargo",
    image: "/Images/haha.png",
    excerpt: "The United Nations shipping agency is on the cusp of introducing binding regulations to phase out fossil fuel use in global shipping...",
    url: "https://www.cnbc.com/2025/04/09/carbon-tax-first-ever-global-emissions-levy-on-the-table-at-imo-talks.html",
  },
  {
    title: "How Will Tariffs Affect Your Investments?",
    category: "Tariffs",
    image: "/Images/32.jpg",
    excerpt: "With President Donald Trump's new trade strategy now taking shape, American investors are reacting to policy changes that have upturned how the U.S. taxes goods brought in from abroad...",
    url: "https://money.usnews.com/investing/articles/how-will-tariffs-affect-your-investments",
  },
  {
    title: "Indonesia's export and consumption strategies to counter the impact of Trump's tariffs",
    category: "Indonesia News",
    image: "/Images/trumpcok.png",
    excerpt: "Tariff war 2.0 in 2025 begins with the US implementing reciprocal import tariffs, which are determined based on the difference between import tariffs...",
    url: "https://riau.antaranews.com/berita/410645/strategi-ekspor-dan-konsumsi-indonesia-menangkal-dampak-tarif-trump",
  },
];

const News = () => {
  // Animation controls
  const headerControls = useAnimation();
  const newsControls = useAnimation();
  const buttonControls = useAnimation();

  // In-view hooks
  const [headerRef, headerInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [newsRef, newsInView] = useInView({ threshold: 0.2, triggerOnce: true });
  const [buttonRef, buttonInView] = useInView({ threshold: 0.5, triggerOnce: true });

  useEffect(() => {
    if (headerInView) {
      headerControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" },
      });
    }

    if (newsInView) {
      newsControls.start((i) => ({
        opacity: 1,
        y: 0,
        rotateY: 0,
        transition: {
          duration: 0.6,
          delay: i * 0.2,
          ease: "easeOut",
        },
      }));
    }

    if (buttonInView) {
      buttonControls.start({
        opacity: 1,
        scale: 1,
        transition: { duration: 0.5, ease: "easeOut" },
      });
    }
  }, [headerInView, newsInView, buttonInView, headerControls, newsControls, buttonControls]);

  return (
    <section id= "#news" className="bg-gradient-to-b from-white via-[#f9f9f9] to-white py-24 px-6 lg:px-20">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: -30 }}
          animate={headerControls}
          className="mb-16 text-center"
        >
          <h3 className="text-red-600 font-bold text-lg uppercase tracking-wide">News</h3>
          <h2 className="text-blue-900 text-4xl font-extrabold leading-tight">Latest Articles & Updates</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-14" ref={newsRef}>
          {newsData.map((item, index) => (
            <motion.div
              key={index}
              custom={index}
              initial={{ opacity: 0, y: 50, rotateY: 15 }}
              animate={newsControls}
              className="relative group rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition duration-300 bg-white border border-gray-100"
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
            >
              <motion.div
                className="h-64 overflow-hidden"
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.5 },
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/api/placeholder/800/600";
                  }}
                />
              </motion.div>
              <div className="p-6 flex flex-col gap-3">
                <span className="text-sm text-red-700 font-semibold uppercase tracking-wide">
                  {item.category}
                </span>
                <h3 className="text-2xl font-bold text-blue-900 leading-snug group-hover:underline">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.excerpt}
                </p>
                <a
                  href={item.url}
                  className="inline-flex items-center gap-2 text-blue-900 font-medium mt-4 group hover:text-blue-600 transition-colors"
                >
                  Read More <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default News;