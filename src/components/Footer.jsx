// Footer.jsx
import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, X, FileText } from "lucide-react";
import { Facebook, Instagram, Linkedin } from "lucide-react";

const TermsOverlay = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-60 backdrop-blur-sm">
      <div className="relative bg-white w-full max-w-3xl max-h-[90vh] overflow-hidden rounded-xl shadow-2xl flex flex-col">
        {/* Header with decorative elements */}
        <div className="relative">
          <div className="absolute top-0 left-0 w-full h-2 bg-red-600"></div>
          <div className="absolute top-2 left-0 w-full h-1 bg-blue-600"></div>
          
          <div className="pt-8 pb-6 px-8 border-b border-gray-100">
            <div className="flex items-start">
              <div className="mr-4 p-3 rounded-lg bg-red-50 text-red-600">
                <FileText size={24} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Export Terms & Conditions</h2>
                <p className="text-gray-500 mt-1">Effective: {new Date().toLocaleDateString()}</p>
              </div>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content with scrollable area */}
        <div className="flex-1 overflow-y-auto px-8 py-6">
          <div className="space-y-8">
            {/* Article 1 */}
            <div className="relative pl-8">
              <div className="absolute left-0 top-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">1</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">General Provisions</h3>
              <div className="space-y-3 text-gray-700">
                <p>These Terms govern all export services provided by PT BUANA INDO PRIMA ("BIP"). By engaging our services, you agree to these Terms in full.</p>
                <p>All services are subject to Indonesian export regulations and international trade laws.</p>
              </div>
            </div>

            {/* Article 2 */}
            <div className="relative pl-8">
              <div className="absolute left-0 top-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">2</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Service Scope</h3>
              <div className="space-y-3 text-gray-700">
                <p>BIP provides comprehensive export services including:</p>
                <ul className="list-disc pl-5 space-y-2">
                  <li>Export documentation preparation</li>
                  <li>Customs clearance assistance</li>
                  <li>Logistics coordination</li>
                  <li>Compliance management</li>
                </ul>
              </div>
            </div>

            {/* Article 3 */}
            <div className="relative pl-8">
              <div className="absolute left-0 top-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">3</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Pricing & Payment</h3>
              <div className="space-y-3 text-gray-700">
                <p>All fees are quoted in USD unless otherwise specified. Payment terms:</p>
                <div className="bg-gray-50 p-4 rounded-lg border-l-4 border-red-600">
                  <p className="font-medium">50% deposit required upon engagement</p>
                  <p className="font-medium">Balance due prior to shipment</p>
                  <p className="text-sm text-gray-500 mt-1">Late payments incur 2% monthly interest</p>
                </div>
              </div>
            </div>

            {/* Article 4 */}
            <div className="relative pl-8">
              <div className="absolute left-0 top-0 w-6 h-6 bg-red-100 rounded-full flex items-center justify-center text-red-600 font-bold">4</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Liability</h3>
              <div className="space-y-3 text-gray-700">
                <p>BIP's liability is limited to direct damages not exceeding the total service fees paid.</p>
                <p>We are not liable for delays or failures caused by:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Government actions or regulations</li>
                  <li>Natural disasters or force majeure</li>
                  <li>Third-party service providers</li>
                </ul>
              </div>
            </div>

            {/* Article 5 */}
            <div className="relative pl-8">
              <div className="absolute left-0 top-0 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold">5</div>
              <h3 className="text-lg font-bold text-gray-900 mb-3">Governing Law</h3>
              <div className="space-y-3 text-gray-700">
                <p>These Terms shall be governed by and construed in accordance with the laws of the Republic of Indonesia.</p>
                <p>Any disputes shall be resolved exclusively in the courts of Gresik, East Java.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer with action buttons */}
        <div className="border-t border-gray-200 bg-gray-50 px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="text-sm text-gray-500">
              <p>PT BUANA INDO PRIMA • Tax ID: 87236***</p>
            </div>
            <div className="flex space-x-3">
              <button 
                onClick={onClose}
                className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 transition-colors"
              >
                Decline
              </button>
              <button 
                onClick={onClose}
                className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors flex items-center"
              >
                Accept Terms
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer = () => {
  const [showTerms, setShowTerms] = useState(false);

  return (
    <>
      <footer className="relative bg-gradient-to-b from-[#0f172a] to-[#1e293b] text-white pt-20 pb-10 px-6 lg:px-20 overflow-hidden">
        <div className="absolute inset-0 bg-[url('/img/world-map-dots.png')] bg-cover bg-center opacity-10 z-0" />
        
        <div className="relative z-10 max-w-[1600px] mx-auto">
          {/* Main Content Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {/* Logo & Description */}
            <div className="flex flex-col">
              <div className="mb-1 mt-[-20px]">
                <img
                  src="/Images/foot.png"
                  alt="BSC Logo"
                  className="w-48 hover:scale-105 transition-transform duration-300"
                />
              </div>
              <p className="text-gray-300 text-base leading-relaxed mb-6">
                With our extensive experience and knowledge of the logistics industry within Indonesia and globally, we understand the requirements and demands that come with sourcing, shipping and storage.
              </p>
              
              {/* Social Media Links */}
              <div className="flex space-x-4 mt-auto">
                <a href="https://www.facebook.com/profile.php?id=100089214422873" className="text-gray-400 hover:text-[#FBBF24] transition-colors">
                  <Facebook size={20} />
                </a>
                <a href="https://www.instagram.com/buana_indo_prima?igsh=bzlvM2VueHViNGM0" className="text-gray-400 hover:text-[#FBBF24] transition-colors">
                  <Instagram size={20} />
                </a>
                <a href="https://www.linkedin.com/in/buana-indo-prima-6385ba25b/" className="text-gray-400 hover:text-[#FBBF24] transition-colors">
                  <Linkedin size={20} />
                </a>
              </div>
              
              <a href="/about" className="mt-6 inline-flex items-center text-[#FBBF24] hover:underline group">
                <span className="mr-1 group-hover:mr-2 transition-all">›</span> More About Us
              </a>
            </div>

            {/* Useful Links */}
            <div>
              <h4 className="text-xl font-bold text-[#FBBF24] mb-6 pb-2 border-b border-[#FBBF24]/30">Links</h4>
              <ul className="space-y-3 text-gray-300">
                <li>
                  <a href="/about" className="hover:text-white flex items-center group">
                    <span className="mr-2 group-hover:mr-3 transition-all">›</span> About PT.BIP
                  </a>
                </li>
                <li>
                  <button 
                    onClick={() => setShowTerms(true)}
                    className="hover:text-white flex items-center group w-full text-left"
                  >
                    <span className="mr-2 group-hover:mr-3 transition-all">›</span> Terms & Conditions
                  </button>
                </li>
                <li>
                  <a href="#news" className="hover:text-white flex items-center group">
                    <span className="mr-2 group-hover:mr-3 transition-all">›</span> News
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-xl font-bold text-[#FBBF24] mb-6 pb-2 border-b border-[#FBBF24]/30">Find Us</h4>
              <ul className="space-y-4 text-gray-300 text-base">
                <li className="flex items-center gap-3">
                  <Phone className="text-[#FBBF24] flex-shrink-0" size={20} />
                  <a href="tel:+628123954292" className="hover:text-white transition-colors">+62-851-8305-7712</a>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="text-[#FBBF24] flex-shrink-0" size={20} />
                  <a href="mailto:info@balisourcingcargo.com" className="hover:text-white transition-colors">Contact@buana-indo-prima.com</a>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="text-[#FBBF24] mt-1 flex-shrink-0" size={20} />
                  <span className="hover:text-white transition-colors">
                    Monday - Saturday<br />
                    09.00 am to 05.00pm<br />
                    <span className="text-[#FBBF24]">(Sunday: Closed)</span>
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="text-[#FBBF24] mt-1 flex-shrink-0" size={20} />
                  <span className="hover:text-white transition-colors">
                    Legundi Business Park<br />
                    Jl. Karangandong No.58.<br />
                    Dusun Banjarsari, Banjaran, Kec. Driyorejo,<br />
                    Kabupaten Gresik, Jawa Timur 61177
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Copyright Section */}
          <div className="relative z-10 mt-16 border-t border-gray-700 pt-8 flex flex-col md:flex-row items-center justify-between text-gray-400 text-sm">
            <div className="mb-4 md:mb-0">
              <p>© {new Date().getFullYear()} PT BUANA INDO PRIMA. All rights reserved.</p>
            </div>
            <div className="text-center md:text-right">
              <p className="mb-2 md:mb-0">PT BUANA INDO PRIMA • Your Trusted Eksport Partner</p>
              <p className="text-xs mt-2 opacity-80">Registered Company • Tax ID: 87236***</p>
            </div>
          </div>
        </div>

        {/* Back to Top Button */}
        <a 
          href="#top" 
          className="fixed bottom-8 right-8 z-20 bg-[#FBBF24] hover:bg-yellow-400 text-[#0f172a] p-3 rounded-full shadow-lg transition-all hover:shadow-xl hover:scale-110"
          aria-label="Back to top"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M3.293 9.707a1 1 0 011.414 0L10 5.414l5.293 4.293a1 1 0 011.414-1.414l-6-6a1 1 0 00-1.414 0l-6 6a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
        </a>
      </footer>

      {/* Terms Overlay */}
      {showTerms && <TermsOverlay onClose={() => setShowTerms(false)} />}
    </>
  );
};

export default Footer;