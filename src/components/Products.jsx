// Product.jsx
import React, { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

const products = [
  {
    name: "Organic Fertilizer - Natural Soil Enhancement Solution",
    image: "/img/0.png",
    shortDescription: "Premium organic fertilizer designed to maximize crop yields and soil health using sustainable, eco-friendly ingredients for both commercial farming and home gardening.",
    fullDescription: (
      <>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">What is Fertilizer?</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Fertilizer is a substance used to enhance soil fertility and promote plant growth by providing essential nutrients. It can be organic (such as compost, manure, and guano) or inorganic (synthetic chemical-based fertilizers). The primary nutrients found in fertilizers are nitrogen (N), phosphorus (P), and potassium (K), which are crucial for plant development.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Benefits of Fertilizers</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Fertilizers help improve crop yields, strengthen plant resistance to diseases, and support sustainable agriculture. However, excessive use of synthetic fertilizers can lead to environmental concerns, such as soil degradation and water pollution.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Types of Organic Fertilizers</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li><strong>Guano Phosphate:</strong> Derived from accumulated bird or bat droppings, rich in phosphorus. Enhances root development, flowering, and fruiting in plants.</li>
          <li><strong>Bat Guano:</strong> Composed of bat droppings, packed with nitrogen, phosphorus, and potassium. Improves soil fertility and promotes plant growth.</li>
          <li><strong>Magnesium Kieserite:</strong> Provides magnesium and sulfur, crucial for chlorophyll production and enzyme functions.</li>
        </ul>
      </>
    ),
    highlight: "USDA Organic • Eco-Friendly • Enhanced Crop Yield",
    status: "Available",
  },
  {
    name: "Miscelleneous",
    image: "/img/1.png",
    shortDescription: "Comprehensive range of high-quality agricultural implements and tools designed for maximum efficiency, durability, and precision in modern farming operations.",
    fullDescription: (
      <>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">What is Miscelleneous?</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Selling miscellaneous products like palm seed, Bidara seed, legundi Seed, gentry and orchid steam can be a unique and profitable venture, especially if you focus on their distinct qualities and uses. Here's a breakdown.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">What You Get</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li><strong>Palm Seed:</strong> Often used in crafting accessories like bracelets or tasbih (prayer beads), biji gebang is valued for its rarity and aesthetic appeal. Highlighting its uniqueness and cultural significance can attract buyers.</li>
          <li><strong>Bidara Seed:</strong> Known for its association with traditional medicine and spiritual practices, biji bidara can be marketed to those interested in natural remedies or cultural heritage.</li>
          <li><strong>Legundi Seed:</strong> This seed may have specific uses in herbal medicine. Emphasizing its natural and eco-friendly aspects could appeal to environmentally conscious consumers.</li>
          <li><strong>Gentry:</strong> If this refers to a specific product or material, understanding its unique features and target audience is key. For example, if it's a type of wood or seed, its applications in crafting or traditional practices could be a selling point.</li>
          <li><strong>Orchid Stems:</strong> Orchid stems are valued for their beauty in floral arrangements and their use in creating decorative pieces like home décor. In traditional medicine, some parts of orchids might be sought after for their health benefits.</li>
          <li><strong>Other Items:</strong> Accessories and Medicine: This category could include natural stones, herbs, seeds, and plant-based materials that can be creatively transformed into jewelry, prayer tools, or healing products.</li>
        </ul>
      </>
    ),
    highlight: "Precision Engineering • Labor-Saving • Multi-Crop Compatible",
    status: "Custom Order",
  },
  {
    name: "Sustainable Biofuel Briquettes - Eco-Friendly Alternative Energy",
    image: "/img/2.png",
    shortDescription: "High-density biomass briquettes produced from coconut shells and rice husks, providing clean-burning, carbon-neutral fuel alternatives for industrial and residential applications.",
    fullDescription: (
      <>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">What Are Biomass Briquettes?</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Our biomass briquettes are compressed organic materials that offer a sustainable alternative to fossil fuels, manufactured through an eco-friendly process that converts agricultural waste into high-efficiency fuel sources.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">The Benefits of Biofuel Briquettes</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li><strong>Energy Efficiency:</strong> Higher calorific value (4200-4500 kcal/kg) than conventional coal.</li>
          <li><strong>Carbon Footprint:</strong> Near carbon-neutral with minimal greenhouse gas emissions during combustion.</li>
          <li><strong>Cost Effectiveness:</strong> 30-40% more economical than fossil fuel alternatives with consistent pricing.</li>
        </ul>
        <p className="text-gray-600 text-sm sm:text-base mb-2"><strong>Technical Specifications:</strong></p>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li>Raw Materials: Coconut shells, rice husks, agricultural residues</li>
          <li>Moisture Content: &lt;8%</li>
          <li>Ash Content: &lt;4%</li>
          <li>Bulk Density: &gt;1.2 g/cm<sup>3</sup></li>
          <li>Burn Time: 2-3 hours per standard briquette</li>
        </ul>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Also available: Food-grade coconut shell bowls for sustainable dining experiences - 100% natural, biodegradable, and ethically sourced.
        </p>
      </>
    ),
    highlight: "Carbon Neutral • High Energy Density • Upcycled Agricultural Waste",
    status: "Available",
  },
  {
    name: "Coconut Products & Derivatives - Natural Health Essentials",
    image: "/img/3.png",
    shortDescription: "Comprehensive range of premium coconut-derived products including virgin coconut oil, coconut sugar, flour, and cosmetic ingredients sourced directly from sustainable plantations.",
    fullDescription: (
      <>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Coconut and Its Derivatives</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Coconut and its derivatives, such as cocofiber and cocopeat, are versatile and sustainable products. Beyond the edible portions, the outer husk provides innovative solutions for various industries.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">The Wonder of Coconut</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Coconut is a tropical fruit known for its nutritious flesh and refreshing water. Its non-edible components, like the husk and shell, are used in crafts, utensils, and as fuel.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Cocofiber: Strong and Durable</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Cocofiber, or coir, is extracted from the outer husk and is used in ropes, mats, erosion control, car upholstery, and home décor.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Cocopeat: The Gardener’s Gold</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Cocopeat, or coir pith, is a spongy material used in horticulture for plant growth, soil conditioning, and as an eco-friendly substitute for peat moss.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Desiccated Coconut</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Desiccated coconut is dried, shredded coconut meat used in baking and cooking. It is rich in flavor, fiber, and healthy fats.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Sustainability Matters</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          The coconut industry promotes sustainability through the use of agricultural by-products like cocofiber and cocopeat, which are biodegradable and renewable.
        </p>
      </>
    ),
    highlight: "Organic Certified • Sustainable Sourcing • Nutrient-Dense",
    status: "Limited Stock",
  },
  {
    name: "Signature Fish & Seafood Products - Premium Marine Harvest",
    image: "/Images/t.png",
    shortDescription: "Diverse range of high-quality fish and seafood products sourced from reputable suppliers and sustainable fisheries, available in fresh and frozen formats for global markets.",
    fullDescription: (
      <>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Premium Fish & Seafood Products</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          We offer a diverse range of high-quality fish and seafood products, sourced from reputable suppliers and fisheries. Our portfolio includes:
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Finfish</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li><strong>Tuna:</strong> Fresh and frozen tuna, suitable for sashimi-grade and canning applications.</li>
          <li><strong>Tilapia:</strong> Fresh and frozen tilapia, a popular species for aquaculture and global markets.</li>
          <li><strong>Pangasius:</strong> Fresh and frozen pangasius, a versatile species for various culinary applications.</li>
          <li><strong>Barramundi:</strong> Fresh and frozen barramundi, a premium species prized for its flavor and texture.</li>
          <li><strong>Spanish Mackerel:</strong> Fresh and frozen Spanish mackerel, a popular species for sashimi and sushi.</li>
          <li><strong>Ribbon Fish:</strong> Fresh and frozen ribbon fish, a versatile species for various culinary applications.</li>
          <li><strong>Eel:</strong> Fresh and frozen eel, a premium species prized for its flavor and texture.</li>
        </ul>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Shellfish and Cephalopods</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li><strong>Shrimp:</strong> Fresh and frozen shrimp, a popular species for aquaculture and global markets.</li>
          <li><strong>Squid:</strong> Fresh and frozen squid, a popular species for various culinary applications.</li>
          <li><strong>Octopus:</strong> Fresh and frozen octopus, a premium species prized for its flavor and texture.</li>
        </ul>
        <p className="text-gray-600 text-sm sm:text-base mb-2">Our fish and seafood products are available in various forms, including:</p>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li>Fresh and frozen whole fish</li>
          <li>Filleted and processed products</li>
        </ul>
        <p className="text-gray-600 text-sm sm:text-base mb-4">
          We prioritize quality and sustainability, ensuring that our products meet or exceed international standards. Our suppliers adhere to rigorous quality control measures.
        </p>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          <strong>Signature Quality:</strong> Each product in our signature line features our exclusive traceability system that allows customers to verify the origin, harvest date, and processing details of their seafood products.
        </p>
      </>
    ),
    highlight: "Sustainably Sourced • Premium Quality • Full Traceability",
    status: "Signature Product",
  },
  {
    name: "Fishmeal and Fish Oil - Essential Marine Nutrition",
    image: "/img/4.png",
    shortDescription: "Premium-grade fishmeal and fish oil rich in omega-3 fatty acids, high-quality proteins, and essential micronutrients for aquaculture, livestock feed, and nutraceutical applications worldwide.",
    fullDescription: (
      <>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">What Are Fishmeal and Fish Oil?</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          <strong>Fishmeal:</strong> A superior protein concentrate manufactured through controlled processing of sustainably sourced marine fish, providing essential amino acids critical for optimal animal growth and development.
        </p>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          <strong>Fish Oil:</strong> A nutrient-dense marine lipid extract containing concentrated omega-3 fatty acids (EPA and DHA) vital for cardiovascular health, neural development, and inflammatory response regulation in both animals and humans.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">The Benefits of Fishmeal</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li><strong>Complete Protein Source:</strong> Contains all essential amino acids in highly digestible form for maximum nutritional absorption.</li>
          <li><strong>Feed Conversion:</strong> Significantly improves growth rates and feed efficiency in aquaculture and livestock production.</li>
          <li><strong>Marine Certification:</strong> Sourced according to MSC and IFFO RS sustainability standards.</li>
          <li><strong>Raw Materials:</strong> Premium varieties including Sardinella, Decapterus, Nemipterus, Leiognathidae.</li>
        </ul>
        <p className="text-gray-600 text-sm sm:text-base mb-2"><strong>Specification by SGS Laboratory:</strong></p>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li>Protein: Min 55% & 60%</li>
          <li>TVBN: Max 150/100gr</li>
          <li>Moisture: Max 10%</li>
          <li>Fat: Max 20%</li>
          <li>Ash: Max 20%</li>
        </ul>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">The Benefits of Fish Oil</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li><strong>Omega-3 Concentration:</strong> Exceptional source of EPA and DHA fatty acids essential for neurological development and inflammation reduction.</li>
          <li><strong>Bioavailability:</strong> Superior absorption compared to plant-based omega sources.</li>
          <li><strong>Production Standards:</strong> Manufactured using molecular distillation for maximum purity.</li>
          <li><strong>Raw Materials:</strong> Premium Sardinella and Tuna species.</li>
        </ul>
        <p className="text-gray-600 text-sm sm:text-base mb-2"><strong>Specification by SGS Laboratory:</strong></p>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li>Iodine: Min 150</li>
          <li>FFA: Max 2%</li>
          <li>Moisture: Max 1%</li>
          <li>EPA + DHA: Min 26%</li>
          <li>Peroxide: Max 5meq/kg</li>
          <li>Anisidine: Max 25%</li>
        </ul>
      </>
    ),
    highlight: "MSC Certified • Omega-3 Rich • High Protein Content",
    status: "Available",
  },
  {
    name: "Premium Wood Pellets - Sustainable Biomass Energy",
    image: "/img/5.png",
    shortDescription: "High-density wood pellets manufactured from responsibly sourced timber, providing clean-burning renewable energy for residential heating, commercial applications, and power generation.",
    fullDescription: (
      <>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Wood Pellets: A Sustainable Energy Solution</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          With the growing demand for renewable energy sources, wood pellets have emerged as a key player in the global effort to reduce carbon emissions and promote sustainable practices. These small, cylindrical pieces of compressed wood are transforming how we approach energy production and consumption.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">What Are Wood Pellets?</h4>
        <p className="text-gray-600 text-sm sm:text-base mb-2">
          Wood pellets are made from compacted sawdust and other wood waste materials. They are an eco-friendly alternative to fossil fuels, providing a clean and efficient source of energy for heating and power generation.
        </p>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Our Specifications</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li>Moisture: 10% Max</li>
          <li>Calorific: &gt;4300 Kcal</li>
          <li>Ash: &lt; 2%</li>
          <li>Diameter: 6mm and 8mm</li>
          <li>Certification: COA, SVLK, and FSC</li>
        </ul>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">The Benefits of Wood Pellets</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li><strong>Renewable and Sustainable:</strong> Unlike coal or natural gas, wood pellets are made from renewable resources, primarily leftover wood from sawmills and forestry operations.</li>
          <li><strong>Lower Emissions:</strong> When burned, wood pellets produce significantly fewer greenhouse gases compared to traditional fossil fuels.</li>
          <li><strong>Cost-Effective:</strong> Due to their high energy density and efficient burning, wood pellets provide excellent value for heating homes, businesses, and industrial facilities.</li>
          <li><strong>Versatility:</strong> Wood pellets can be used in stoves, boilers, and even combined heat and power (CHP) plants.</li>
        </ul>
        <h4 className="text-blue-900 text-base sm:text-lg font-semibold mt-4">Applications</h4>
        <ul className="text-gray-600 text-sm sm:text-base mb-2 list-disc list-inside">
          <li><strong>Residential Heating:</strong> Pellet stoves and boilers are increasingly popular among homeowners seeking sustainable heating solutions.</li>
          <li><strong>Industrial Power Generation:</strong> Wood pellets are used as a fuel source in large-scale energy plants to generate electricity and heat.</li>
        </ul>
      </>
    ),
    highlight: "ENplus Certified • Carbon Neutral • High Energy Density",
    status: "By Request",
  },
];

const Product = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  // Animation controls
  const headerControls = useAnimation();
  const productControls = useAnimation();

  // In-view hooks
  const [headerRef, headerInView] = useInView({ threshold: 0.3, triggerOnce: true });
  const [productRef, productInView] = useInView({ threshold: 0.2, triggerOnce: true });

  useEffect(() => {
    if (headerInView) {
      headerControls.start({
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeInOut" },
      });
    }

    if (productInView) {
      productControls.start((i) => ({
        opacity: 1,
        scale: 1,
        transition: {
          duration: 0.7,
          delay: i * 0.2,
          ease: "easeOut",
          type: "tween",
        },
      }));
    }
  }, [headerInView, productInView, headerControls, productControls]);

  return (
    <section id="products" className="bg-white py-10 sm:py-12 md:py-16 lg:py-20 px-4 sm:px-6 md:px-10 lg:px-20">
      <div className="container mx-auto max-w-[1600px]">
        <motion.header
          ref={headerRef}
          initial={{ opacity: 0, y: -40 }}
          animate={headerControls}
          className="mb-8 sm:mb-10 md:mb-12 text-center sm:text-left"
        >
          <h3 className="text-red-700 font-bold text-base sm:text-lg md:text-xl uppercase">Our Products</h3>
          <h2 className="text-blue-900 text-2xl sm:text-3xl md:text-4xl font-bold mt-2 mb-4">Sustainable Agricultural Solutions</h2>
          <p className="text-gray-700 text-sm sm:text-base md:text-lg max-w-full sm:max-w-3xl mx-auto sm:mx-0">
            Discover our premium range of sustainable agricultural products and natural resources — expertly crafted to optimize farming efficiency, promote environmental sustainability, and meet global market demands.
          </p>
        </motion.header>

        <div className="space-y-12 sm:space-y-14 md:space-y-16" ref={productRef}>
          {products.map((product, index) => (
            <motion.article
              key={index}
              custom={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={productControls}
              className="flex flex-col md:flex-row items-start gap-6 sm:gap-8 border-b pb-8 sm:pb-10"
              whileHover={{
                y: -5,
                transition: { duration: 0.3, ease: "easeOut" },
              }}
            >
              <motion.div
                className="w-full h-60 sm:h-72 md:h-80 overflow-hidden rounded-xl shadow"
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.1)",
                  transition: { duration: 0.4 },
                }}
              >
                <img
                  src={product.image}
                  alt={`${product.name} - Sustainable Agricultural Product`}
                  className="w-full h-full object-cover transition-transform duration-300"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/api/placeholder/800/600";
                  }}
                />
              </motion.div>
              <div className="w-full">
                <h3 className="text-blue-900 text-lg sm:text-xl md:text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-600 text-sm sm:text-base mb-3">
                  {expandedIndex === index ? "" : product.shortDescription}
                </p>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.5, ease: "easeInOut" }}
                  >
                    {product.fullDescription}
                  </motion.div>
                )}
                {product.highlight && (
                  <p className="text-xs sm:text-sm text-blue-600 italic mb-2">{product.highlight}</p>
                )}
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                  <button
                    onClick={() => toggleExpand(index)}
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-full hover:bg-blue-900 transition-colors duration-300 w-full sm:w-auto"
                  >
                    {expandedIndex === index ? "Read Less" : "Read More"}
                  </button>
                  <span className="inline-block px-4 py-1 text-xs sm:text-sm font-medium rounded-full bg-red-100 text-red-700 border border-red-200">
                    {product.status}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;