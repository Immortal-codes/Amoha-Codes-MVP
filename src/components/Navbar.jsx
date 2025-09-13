import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-[#6334B9] text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold">Amoha Codes</div>
        <div className="flex space-x-6">
          <a href="#testimonials" className="hover:text-gray-300">Testimonials</a>
          <a href="#team" className="hover:text-gray-300">My Team</a>
          <a href="#faq" className="hover:text-gray-300">FAQ</a>
          <a href="#contact" className="hover:text-gray-300">Contact</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
