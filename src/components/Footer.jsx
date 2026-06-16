// src/components/Footer.jsx
import React from 'react';
function Footer(){
    return (
            <footer Class="bg-[#5b705c] text-white py-8">
                <div Class="container mx-auto px-4 text-center">
                    
                    {/* Logo */}
                    <img
                    src="../src/assets/images/logo.png"
                    alt="Faisal Heights Logo"
                    Class="mx-auto mb-6 h-20 w-auto"
                    />

                    {/* Menu */}
                    <ul Class="flex justify-center gap-8 mb-6">
                        <li>
                            <a href="/" Class=" font-[Oswal, sans-serif] hover:text-[#C29F7B] transition-colors">
                            Home
                            </a>
                        </li>
                        <li>
                            <a href="/services" Class=" font-[Oswal, sans-serif] hover:text-[#C29F7B] transition-colors">
                            Services
                            </a>
                        </li>
                        <li>
                            <a href="/about" Class=" font-[Oswal, sans-serif] hover:text-[#C29F7B] transition-colors">
                            About
                            </a>
                        </li>
                        <li>
                            <a href="/contact" Class="font-[Oswal, sans-serif] hover:text-[#C29F7B] transition-colors">
                            Contact
                            </a>
                        </li>
                    </ul>

                    {/* Copyright */}
                    <p Class="text-sm border-t border-white/20 pt-4 font-[Oswal, sans-serif]">
                    ⓒ Copyright 2026 Faisal Heights. All rights reserved.
                    </p>

                </div>
            </footer>

    );
}
export default Footer;