// src/components/Header.jsx
import React from 'react';
import './style.css';
function Header() {
  return (
    
    // <header className="header">
      <header class="flex m-auto items-center items-center justify-between px-8 py-4 w-[1400px] ">
      {/* Logo */}
      <div className="header-logo">
      <img class="h-20 " src="../src/assets/images/logo.png" alt="Logo" />
      </div>

      {/* Menu */}
      <nav className="header-menu">
        <ul class="flex items-center justify-between text-[18px] gap-10  font-[Oswal, sans-serif] font-style: light px-8 py-4 list-image-none font-sansOswal " >
          <li class="hover:text-[#C29F7B] cursor-pointer transition-colors duration-300"><a href="#home">Home</a></li>
          <li class="hover:text-[#C29F7B] cursor-pointer transition-colors duration-300"><a href="#about">About</a></li>
          <li class="hover:text-[#C29F7B] cursor-pointer transition-colors duration-300"><a href="#services">Services</a></li>
          <li class="hover:text-[#C29F7B] cursor-pointer transition-colors duration-300"><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Button */}
      <div class="bg-[#C29F7B] p-[10px] text-white  font-[Oswal, sans-serif] text-[18px] hover:bg-[transparent] border-2 border-[#C29F7B] text-black" >
        <button>Book Demo</button>
      </div>
    </header>


  
    
  );
}

export default Header;