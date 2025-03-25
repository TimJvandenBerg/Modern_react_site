import React, { useState } from "react";
import { HiX, HiMenu } from "react-icons/hi";
import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#");
  const navLinks = [
    { href: "#", label: "Home" },
    { href: "#about", label: "Over ons" },
    { href: "#services", label: "Diensten" },
    { href: "#testimonials", label: "Aanbevelingen" },
  ];

  return (
    <motion.nav
      variants={fadeIn("down", 0.2)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm"
    >
      <div className="container mx-auto flex justify-between items-center py-4 sm:ps-6 lg:px-8 md:h-20 h-16">
        {/* Logo */}
        <div className="flex items-center cursor-pointer gap-1">
          <div className="w-4 h-4 bg-blue-600 rounded-full opacity-75 hover:opacity-100 transition-opacity"></div>
          <div className="w-4 h-4 bg-red-600 -ml-2 rounded-full opacity-100 hover:opacity-75 transition-opacity"></div>
        </div>

        {/* Nav Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, index) => (
            <a
              key={index}
              href={link.href}
              onClick={() => setActiveLink(link.href)}
              className={`text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-blue-600 after:transition-all after:duration-300 after:ease-in-out 
                        ${
                          activeLink === link.href
                            ? "text-blue-600 after:w-full"
                            : "text-gray-600 hover:text-gray-900"
                        }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Get in touch button */}
        <button className="hidden md:block bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors hover:shadow-lg hover:shadow-blue-200">
          <a href="#newsletter">Schrijf je in!</a>
        </button>

        {/* Hamburger Menu */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
        >
          {isMenuOpen ? (
            <HiX className="size-6" />
          ) : (
            <HiMenu className="size-6" />
          )}
        </button>
      </div>
      {/* Mobile Menu */}
      <div>
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4">
            <div className="container mx-auto px-4 space-y-3">
              {navLinks.map((link, index) => (
                <a
                  key={index}
                  onClick={() => {
                    setActiveLink(link.href);
                    setIsMenuOpen(false);
                  }}
                  className={`block text-sm font-medium py-2
                                    ${
                                      activeLink === link.href
                                        ? "text-blue-600"
                                        : "text-gray-600 hover:text-gray-900"
                                    }`}
                  href={link.href}
                >
                  {link.label}
                </a>
              ))}
              <button
                className="w-full bg-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:bg-blue-700 transition-colors hover:shadow-lg hover:shadow-blue-200"
                onClick={() => setIsMenuOpen(false)}
              >
                <a href="#newsletter">Schrijf je in!</a>
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
