import React, { useState, useEffect } from 'react';
import { Menu, ChevronDown, Phone, Mail, MessageSquare, Instagram, Linkedin, Facebook, PhoneCall, Send, Loader2, X, Clock, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser'; // Impor EmailJS

const Navbar = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [showContactOverlay, setShowContactOverlay] = useState(false);
  const [activeTab, setActiveTab] = useState('contact');
  const [expandedSection, setExpandedSection] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id, event) => {
    event.preventDefault();
    onNavigate('home');
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        window.scrollTo({
          top: element.offsetTop - 100,
          behavior: 'smooth'
        });
      }
    }, 0);
  };

  const navigateToPage = (page, event) => {
    event.preventDefault();
    onNavigate(page);
    setActiveSubmenu(null);
    setIsOpen(false);
    window.scrollTo(0, 0);
  };

  const toggleContactOverlay = () => {
    setShowContactOverlay(!showContactOverlay);
    setIsOpen(false);
    setActiveTab('contact');
    setExpandedSection(null);
  };

const navItems = [
  { label: 'Home', seo: 'global-exports-home', href: '#hero', onClick: (e) => scrollToSection('hero', e) },
  {
    label: 'About Us',
    seo: 'global-exports-about',
    href: '#',
    submenu: [
      { label: 'About PT BIP', seo: 'global-exports-about-pt-bip', href: '#', onClick: (e) => navigateToPage('compro', e) },
      { label: 'Our Documentation', seo: 'global-exports-documentation', href: '#', onClick: (e) => navigateToPage('docs', e) }
    ]
  },
  { label: 'Export Products', seo: 'global-exports-products', href: '#products', onClick: (e) => scrollToSection('products', e) },
  {
    label: 'Export Destinations',
    seo: 'global-exports-destinations',
    href: '#',
    onClick: (e) => navigateToPage('des', e) // Updated to navigate to 'des' page
  },
];

  const handleSubmenuToggle = (index) => {
    setActiveSubmenu(activeSubmenu === index ? null : index);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed w-full z-50 transition-all duration-300 border-b border-gray-200 ${scrolled ? 'bg-white shadow-md py-2 sm:py-3' : 'bg-white py-4 sm:py-5'}`}
      aria-label="Main navigation"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex justify-between items-center">
          <motion.div
            className="flex items-center justify-center"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className="h-8 sm:h-10 overflow-hidden flex items-center" style={{ maxHeight: '40px' }}>
              <a 
                href="#hero" 
                aria-label="Global Exports Home" 
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('home');
                  setTimeout(() => scrollToSection('hero', new Event('click')), 0);
                }}
              >
                <img
                  src="/Images/logo.png"
                  alt="Global Exports Logo"
                  className="h-[100px] sm:h-[150px] w-auto object-contain"
                  style={{ maxHeight: '150px' }}
                />
              </a>
            </div>
          </motion.div>

          <div className="hidden lg:flex space-x-6 xl:space-x-8">
            {navItems.map((item, index) => (
              <div key={index} className="relative group">
                {item.submenu ? (
                  <motion.button
                    className="flex items-center text-gray-700 hover:text-[#0123fb] font-medium transition duration-300 py-2 relative text-sm xl:text-base"
                    onClick={() => handleSubmenuToggle(index)}
                    aria-expanded={activeSubmenu === index}
                    aria-controls={`submenu-${item.seo}`}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.label}
                    <ChevronDown size={16} className="ml-1 transition-transform duration-300 group-hover:rotate-180 text-gray-500" />
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0123fb] transition-all duration-300 group-hover:w-full"></span>
                  </motion.button>
                ) : (
                  <motion.a
                    href={item.href}
                    className="flex items-center text-gray-700 hover:text-[#0123fb] font-medium transition duration-300 py-2 relative text-sm xl:text-base"
                    data-seo={item.seo}
                    whileHover={{ y: -2 }}
                    transition={{ duration: 0.2 }}
                    onClick={item.onClick || undefined}
                  >
                    {item.label}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#0123fb] transition-all duration-300 group-hover:w-full"></span>
                  </motion.a>
                )}

                {item.submenu && (
                  <div 
                    id={`submenu-${item.seo}`}
                    className="absolute mt-2 w-48 sm:w-56 invisible opacity-0 transform translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
                    role="menu"
                    onMouseEnter={() => setActiveSubmenu(index)}
                  >
                    <div className="bg-white rounded-lg shadow-xl border border-gray-100 py-2">
                      {item.submenu.map((subItem, subIndex) => (
                        <motion.a
                          key={subIndex}
                          href={subItem.href}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-[#0123fb] transition duration-200 relative group/item"
                          role="menuitem"
                          data-seo={subItem.seo}
                          whileHover={{ x: 5 }}
                          transition={{ duration: 0.2 }}
                          onClick={subItem.onClick || undefined}
                        >
                          {subItem.label}
                          <span className="absolute -bottom-1 left-4 right-4 w-0 h-0.5 bg-[#0123fb] transition-all duration-300 group-hover/item:w-[calc(100%-2rem)]"></span>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="hidden lg:block">
            <motion.button
              className="bg-blue-600 hover:bg-[#FBBF24] text-white px-4 sm:px-6 py-2 rounded-md transition duration-300 flex items-center font-medium text-sm sm:text-base"
              data-seo="contact-us-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={toggleContactOverlay}
            >
              <Phone size={16} className="mr-2" />
              Contact Us
            </motion.button>
          </div>

          <div className="lg:hidden">
            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-700 hover:text-[#FBBF24] transition duration-300"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation menu"
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      <motion.div
        id="mobile-menu"
        initial={{ height: 0 }}
        animate={{ height: isOpen ? "auto" : 0 }}
        transition={{ duration: 0.4, ease: "easeInOut" }}
        className={`lg:hidden bg-white shadow-lg overflow-hidden`}
        aria-hidden={!isOpen}
      >
        <div className="container mx-auto px-4 sm:px-6 py-4">
          {navItems.map((item, index) => (
            <div key={index} className="py-2 border-b border-gray-100 last:border-b-0">
              {item.submenu ? (
                <motion.button
                  className="flex items-center justify-between w-full text-gray-700 hover:text-[#FBBF24] transition duration-300 py-1 text-base sm:text-lg"
                  onClick={() => handleSubmenuToggle(index)}
                  aria-expanded={activeSubmenu === index}
                  aria-controls={`mobile-submenu-${item.seo}`}
                  data-seo={item.seo}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="font-medium">{item.label}</span>
                  <ChevronDown size={18} className={`transition-transform duration-300 ${activeSubmenu === index ? 'rotate-180' : ''} text-gray-500`} />
                </motion.button>
              ) : (
                <motion.a
                  href={item.href}
                  className="flex items-center justify-between w-full text-gray-700 hover:text-[#FBBF24] transition duration-300 py-1 text-base sm:text-lg"
                  data-seo={item.seo}
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.2 }}
                  onClick={item.onClick || undefined}
                >
                  <span className="font-medium">{item.label}</span>
                </motion.a>
              )}

              {item.submenu && (
                <motion.div
                  id={`mobile-submenu-${item.seo}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={activeSubmenu === index ? { opacity: 1, height: "auto" } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className={`mt-2 ml-4`}
                  role="menu"
                >
                  {item.submenu.map((subItem, subIndex) => (
                    <motion.a
                      key={subIndex}
                      href={subItem.href}
                      className="block w-full text-left py-2 text-sm sm:text-base text-gray-600 hover:text-[#FBBF24] transition duration-200 relative group"
                      role="menuitem"
                      data-seo={subItem.seo}
                      whileHover={{ x: 5 }}
                      transition={{ duration: 0.2 }}
                      onClick={subItem.onClick || undefined}
                    >
                      {subItem.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FBBF24] transition-all duration-300 group-hover:w-20"></span>
                    </motion.a>
                  ))}
                </motion.div>
              )}
            </div>
          ))}

          <div className="py-4">
            <motion.button
              className="bg-blue-600 hover:bg-[#FBBF24] text-white px-6 py-2 rounded-md transition duration-300 flex items-center justify-center font-medium text-base sm:text-lg"
              data-seo="mobile-contact-us-button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onClick={toggleContactOverlay}
            >
              <Phone size={18} className="mr-2" />
              Contact Us
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Modern and Professional Contact Overlay */}
      <AnimatePresence>
        {showContactOverlay && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-gray-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowContactOverlay(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-white/95 backdrop-blur-md rounded-xl shadow-2xl w-full max-w-md sm:max-w-lg p-6 relative overflow-y-auto max-h-[90vh] border border-gray-200/50"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex justify-between items-center mb-6">
                <motion.h3
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1, duration: 0.3 }}
                  className="text-xl sm:text-2xl font-semibold text-gray-900 font-['Inter', 'sans-serif']"
                >
                  Contact Us
                </motion.h3>
                <motion.button
                  onClick={() => setShowContactOverlay(false)}
                  className="text-gray-500 hover:text-[#FBBF24] transition-colors duration-200"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Tab Navigation */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="flex flex-wrap gap-2 border-b border-gray-200 mb-6"
              >
                {[
                  { id: 'contact', label: 'Contact', icon: PhoneCall },
                  { id: 'inquiry', label: 'Inquiry', icon: MessageSquare },
                  { id: 'hours', label: 'Hours', icon: Clock },
                ].map((tab) => (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-200 rounded-t-md ${activeTab === tab.id ? 'text-[#FBBF24] bg-gray-100/50 border-b-2 border-[#FBBF24]' : 'text-gray-700 hover:text-[#FBBF24]'}`}
                    whileHover={{ y: -1 }}
                  >
                    <tab.icon size={14} className="mr-1 sm:mr-2" />
                    {tab.label}
                  </motion.button>
                ))}
              </motion.div>

              {/* Tab Content */}
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="min-h-[250px] sm:min-h-[280px]"
              >
                {activeTab === 'contact' && (
                  <div className="space-y-4 sm:space-y-6">
                    <motion.div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm border border-gray-100" whileHover={{ y: -2 }}>
                      <div className="flex items-start">
                        <PhoneCall size={18} className="text-[#FBBF24] mr-2 sm:mr-3 mt-1" />
                        <div>
                          <p className="font-medium text-gray-800 text-sm sm:text-base">Phone/WhatsApp</p>
                          <a href="https://wa.me/+6285183057712" className="text-blue-600 hover:text-[#FBBF24] transition-colors text-sm sm:text-base">
                            +62-851-8305-7712
                          </a>
                        </div>
                      </div>
                    </motion.div>
                    <motion.div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm border border-gray-100" whileHover={{ y: -2 }}>
                      <div className="flex items-start">
                        <Mail size={18} className="text-[#FBBF24] mr-2 sm:mr-3 mt-1" />
                        <div>
                          <p className="font-medium text-gray-800 text-sm sm:text-base">Email</p>
                          <a href="mailto:info@globalexports.com" className="text-blue-600 hover:text-[#FBBF24] transition-colors text-sm sm:text-base">
                            Contact@buana-indo-prima.com
                          </a>
                        </div>
                      </div>
                    </motion.div>
                    {/* Accordion for Social Media */}
                    <div>
                      <motion.button
                        onClick={() => setExpandedSection(expandedSection === 'social' ? null : 'social')}
                        className="flex items-center justify-between w-full text-left text-gray-800 font-medium py-2 text-sm sm:text-base"
                        whileHover={{ color: '#FBBF24' }}
                      >
                        <span>Social Media</span>
                        <ChevronRight
                          size={18}
                          className={`transition-transform duration-200 ${expandedSection === 'social' ? 'rotate-90' : ''}`}
                        />
                      </motion.button>
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={expandedSection === 'social' ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm border border-gray-100 mt-2">
                          <div className="flex space-x-3 sm:space-x-4">
                            <motion.a href="https://www.instagram.com/buana_indo_prima?igsh=bzlvM2VueHViNGM0" whileHover={{ y: -2 }} className="text-gray-600 hover:text-[#FBBF24]">
                              <Instagram size={18} />
                            </motion.a>
                            <motion.a href="https://www.linkedin.com/in/buana-indo-prima-6385ba25b/" whileHover={{ y: -2 }} className="text-gray-600 hover:text-[#FBBF24]">
                              <Linkedin size={18} />
                            </motion.a>
                            <motion.a href="https://www.facebook.com/profile.php?id=100089214422873" whileHover={{ y: -2 }} className="text-gray-600 hover:text-[#FBBF24]">
                              <Facebook size={18} />
                            </motion.a>
                          </div>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                )}

                {activeTab === 'inquiry' && <QuickMessageForm />}

                {activeTab === 'hours' && (
                  <div className="space-y-4 sm:space-y-6">
                    <motion.div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm border border-gray-100" whileHover={{ y: -2 }}>
                      <div className="flex items-start">
                        <Clock size={18} className="text-[#FBBF24] mr-2 sm:mr-3 mt-1" />
                        <div>
                          <p className="font-medium text-gray-800 text-sm sm:text-base">Operating Hours</p>
                          <ul className="text-gray-600 space-y-1 text-xs sm:text-sm">
                            <li>Monday - Friday: 8:00 AM - 5:00 PM (GMT+7)</li>
                            <li>Saturday: 9:00 AM - 1:00 PM (GMT+7)</li>
                            <li>Sunday: Closed</li>
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                    {/* FAQ Accordion */}
                    <div>
                      <motion.button
                        onClick={() => setExpandedSection(expandedSection === 'faq' ? null : 'faq')}
                        className="flex items-center justify-between w-full text-left text-gray-800 font-medium py-2 text-sm sm:text-base"
                        whileHover={{ color: '#FBBF24' }}
                      >
                        <span>Frequently Asked Questions</span>
                        <ChevronRight
                          size={18}
                          className={`transition-transform duration-200 ${expandedSection === 'faq' ? 'rotate-90' : ''}`}
                        />
                      </motion.button>
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={expandedSection === 'faq' ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="bg-white rounded-lg p-3 sm:p-4 shadow-sm border border-gray-100 mt-2 text-xs sm:text-sm text-gray-600">
                          <p><strong>Q:</strong> How can I track my order?</p>
                          <p><strong>A:</strong> Contact us via email with your order number.</p>
                        </div>
                      </motion.div>
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        @keyframes ring {
          0%, 100% { transform: rotate(0deg); }
          10%, 30%, 50%, 70% { transform: rotate(-10deg); }
          20%, 40%, 60% { transform: rotate(10deg); }
          80% { transform: rotate(8deg); }
          90% { transform: rotate(-8deg); }
        }
        .animate-ring {
          animation: ring 2s ease-in-out infinite;
          transform-origin: 50% 0;
        }
        /* Responsive Adjustments */
        @media (max-width: 640px) {
          .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          #mobile-menu {
            max-height: 80vh;
            overflow-y: auto;
          }
          #mobile-menu::-webkit-scrollbar {
            width: 6px;
          }
          #mobile-menu::-webkit-scrollbar-track {
            background: #f1f1f1;
          }
          #mobile-menu::-webkit-scrollbar-thumb {
            background: #d1d5db;
            border-radius: 3px;
          }
          .text-base {
            font-size: 0.95rem;
          }
          .text-sm {
            font-size: 0.85rem;
          }
          .py-2 {
            padding-top: 0.5rem;
            padding-bottom: 0.5rem;
          }
          .px-4 {
            padding-left: 0.75rem;
            padding-right: 0.75rem;
          }
          .h-24 {
            height: 5rem;
          }
          .max-w-md {
            max-width: 95vw;
          }
        }
        @media (min-width: 641px) and (max-width: 1023px) {
          .container {
            padding-left: 1.5rem;
            padding-right: 1.5rem;
          }
          .text-base {
            font-size: 1rem;
          }
          .text-sm {
            font-size: 0.9rem;
          }
          .max-w-lg {
            max-width: 90vw;
          }
        }
      `}</style>
    </motion.nav>
  );
};

// Enhanced Quick Message Form Component with EmailJS Integration for Vite
const QuickMessageForm = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSending, setIsSending] = useState(false);
  const [errors, setErrors] = useState({});
  const [progress, setProgress] = useState(0);

  // Inisialisasi EmailJS dengan Public Key saat komponen dimuat
  useEffect(() => {
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
    if (publicKey) {
      emailjs.init(publicKey);
    }
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: '' });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.message) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSending(true);
    setProgress(0);
    const interval = setInterval(() => setProgress((prev) => Math.min(prev + 10, 90)), 150);

    try {
      // EmailJS configuration
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        message: formData.message,
        to_email: 'dzakirafa79@gmail.com', // Sesuai dengan template
      };

      // Ambil Service ID dan Template ID dari .env (Vite menggunakan import.meta.env)
      const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

      // Validasi bahwa kredensial tersedia
      if (!serviceID || !templateID || !publicKey) {
        throw new Error('EmailJS credentials are missing. Please check your .env file.');
      }

      // Kirim email menggunakan EmailJS
      await emailjs.send(serviceID, templateID, templateParams);

      clearInterval(interval);
      setProgress(100);
      setTimeout(() => {
        setIsSending(false);
        setFormData({ name: '', email: '', message: '' });
        setProgress(0);
        alert('Inquiry submitted successfully! We will get back to you soon.');
      }, 300);
    } catch (error) {
      clearInterval(interval);
      setIsSending(false);
      setProgress(0);
      alert('Failed to send inquiry. Please try again later.');
      console.error('EmailJS Error:', error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 font-['Inter', 'sans-serif']">
      <div>
        <label htmlFor="name" className="block text-xs sm:text-sm font-medium text-gray-800 mb-1">
          Name
        </label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Your name"
          className={`w-full p-2 sm:p-3 rounded-md border ${errors.name ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-[#FBBF24] focus:border-transparent transition-all duration-200 bg-white text-sm sm:text-base`}
        />
        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
      </div>
      <div>
        <label htmlFor="email" className="block text-xs sm:text-sm font-medium text-gray-800 mb-1">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Your email"
          className={`w-full p-2 sm:p-3 rounded-md border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-[#FBBF24] focus:border-transparent transition-all duration-200 bg-white text-sm sm:text-base`}
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>
      <div>
        <label htmlFor="message" className="block text-xs sm:text-sm font-medium text-gray-800 mb-1">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          placeholder="Your inquiry..."
          className={`w-full p-2 sm:p-3 rounded-md border ${errors.message ? 'border-red-500' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-[#FBBF24] focus:border-transparent resize-none h-20 sm:h-24 transition-all duration-200 bg-white text-sm sm:text-base`}
        />
        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
      </div>
      <div className="relative">
        <motion.button
          type="submit"
          disabled={isSending}
          className="w-full bg-blue-600 text-white py-2 sm:py-3 rounded-md font-medium hover:bg-[#FBBF24] transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center justify-center text-sm sm:text-base"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {isSending ? (
            <Loader2 size={18} className="animate-spin mr-2" />
          ) : (
            <Send size={18} className="mr-2" />
          )}
          {isSending ? 'Submitting...' : 'Submit Inquiry'}
        </motion.button>
        {isSending && (
          <motion.div
            className="absolute top-0 left-0 h-1 bg-[#FBBF24] rounded-t-md"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        )}
      </div>
    </form>
  );
};

export default Navbar;