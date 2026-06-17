// src/components/Header.jsx
import React from 'react';
import logo from '../assets/images/logo.png';
import './style.css';
function Header() {
  return (
    
    <header className="flex m-auto items-center justify-between px-8 py-4 w-[1400px] ">
      {/* Logo */}
      <div className="header-logo">
      <img className="h-20 " src={logo} alt="Logo" />
      </div>

      {/* Menu */}
      <nav className="header-menu">
        <ul className="flex items-center justify-between text-[18px] gap-10  font-[Oswal, sans-serif] font-style: light px-8 py-4 list-image-none font-sansOswal " >
          <li className="hover:text-[#C29F7B] cursor-pointer transition-colors duration-300"><a href="#home">Home</a></li>
          <li className="hover:text-[#C29F7B] cursor-pointer transition-colors duration-300"><a href="#about">About</a></li>
          <li className="hover:text-[#C29F7B] cursor-pointer transition-colors duration-300"><a href="#services">Services</a></li>
          <li className="hover:text-[#C29F7B] cursor-pointer transition-colors duration-300"><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Button */}
      <div className="bg-[#C29F7B] p-[10px] text-white  font-[Oswal, sans-serif] text-[18px] hover:bg-[transparent] border-2 border-[#C29F7B] text-black" >
        <button>Book Demo</button>
      </div>
    </header>


  
    
  );
}

export default Header;