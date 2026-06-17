// src/components/Footer.jsx
import React from 'react';
import logo from '../assets/images/logo.png';
function Footer(){
    return (
            <footer className="bg-[#5b705c] text-white py-8">
                <div className="container mx-auto px-4 text-center">
                    
                    {/* Logo */}
                    <img
                    src={logo}
                    alt="Faisal Heights Logo"
                    className="mx-auto mb-6 h-20 w-auto"
                    />

                    {/* Menu */}
                    <ul className="flex justify-center gap-8 mb-6">
                        <li>
                            <a href="/" className=" font-[Oswal, sans-serif] hover:text-[#C29F7B] transition-colors">
                            Home
                            </a>
                        </li>
                        <li>
                            <a href="/services" className=" font-[Oswal, sans-serif] hover:text-[#C29F7B] transition-colors">
                            Services
                            </a>
                        </li>
                        <li>
                            <a href="/about" className=" font-[Oswal, sans-serif] hover:text-[#C29F7B] transition-colors">
                            About
                            </a>
                        </li>
                        <li>
                            <a href="/contact" className="font-[Oswal, sans-serif] hover:text-[#C29F7B] transition-colors">
                            Contact
                            </a>
                        </li>
                    </ul>

                    {/* Copyright */}
                    <p className="text-sm border-t border-white/20 pt-4 font-[Oswal, sans-serif]">
                    ⓒ Copyright 2026 Faisal Heights. All rights reserved.
                    </p>

                </div>
            </footer>

    );
}
export default Footer;