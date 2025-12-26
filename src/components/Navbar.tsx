'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navLinks = [
        { href: '#produk', label: 'Produk' },
        { href: '#jaminan', label: 'Keunggulan' },
        { href: '#testimoni', label: 'Testimoni' },
        { href: '#faq', label: 'FAQ' },
        { href: '#tentang', label: 'Tentang Kami' },
    ];

    return (
        <>
            {/* Top Banner */}
            <div className="bg-pink-600 text-white text-center py-2 px-6 text-sm font-semibold">
                <i className="fas fa-gem mr-2"></i>
                Sentuhan Indah untuk Setiap Detikmu
                <i className="fas fa-gem ml-2"></i>
            </div>

            {/* Main Navbar */}
            <nav className="bg-white/95 backdrop-blur-md sticky top-0 z-50 shadow-sm transition-all duration-300">
                <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                    <Link
                        href="#"
                        className="text-3xl font-bold text-pink-600 tracking-tight"
                        aria-label="Kaelyshp Homepage"
                    >
                        kaelyshp
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="space-x-8 hidden md:flex items-center font-medium">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-gray-600 hover:text-pink-600 transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        id="mobile-menu-btn"
                        className="md:hidden text-gray-700 z-50 p-2"
                        aria-label="Toggle Mobile Menu"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <i className={`fas ${mobileMenuOpen ? 'fa-times' : 'fa-bars'} h-6 w-6`}></i>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 animate-slideIn">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="block py-3 px-6 text-gray-700 hover:bg-pink-50 font-medium"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                )}
            </nav>
        </>
    );
}
