import React, { useState } from 'react';

const Navbar = () => {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeLink, setActiveLink] = useState('#home');
    const navLinks = [
        {href: '#home', label: 'Home'},
        {href: '#about', label: 'Over ons'},
        {href: '#services', label: 'Diensten'},
        {href: '#testimonials', label: 'Aanbevelingen'},
    ]

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-50 border-b border-gray-100 shadow-sm">
      <div className="container mx-auto flex justify-between items-center py-4 sm:ps-6 lg:px-8 md:h-20 h-16">
        {/* Logo */}
        <div className="flex items-center cursor-pointer gap-1">
            <div className="w-4 h-4 bg-blue-600 rounded-full opacity-75 hover:opacity-100 transition-opacity"></div>
            <div className="w-4 h-4 bg-red-600 -ml-2 rounded-full opacity-100 hover:opacity-75 transition-opacity"></div>
        </div>
        
        {/* Nav Links */}

        <div>
            {
                navLinks.map((link, index) => (
                    <a key={index} href={link.href} 
                    className={` text-sm font-medium relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-0 hover:after:w-full after:bg-blue-600 after:transition-all after:duration-300 after:ease-in-out 
                        ${activeLink === link.href ? 'text-gray-800 font-bold' : ''}`}>{link.label}</a>
                ))
            }
        </div>

        {/* Get is toutch button */}

        {/* Hamburger Menu */}
         </div>
    </nav>
  );
}
export default Navbar;