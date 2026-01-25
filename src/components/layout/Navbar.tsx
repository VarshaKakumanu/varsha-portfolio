/**
 * Navbar Component
 * Main navigation header
 * Responsive and accessible
 */

"use client";

import Link from "next/link";
import { useState } from "react";
import { SITE_CONFIG, NAVIGATION } from "@/lib/constants";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className='sticky top-0 z-50 border-b border-primary/10 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60'>
      <div className='container mx-auto px-6 py-4 flex items-center justify-between'>
        {/* Logo/Brand */}
        <Link
          href='/'
          className='text-xl font-bold hover:text-primary transition-colors'>
          {SITE_CONFIG.name}
        </Link>

        {/* Desktop Navigation */}
        <div className='hidden md:flex items-center gap-8'>
          {NAVIGATION.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className='text-sm font-medium hover:text-primary transition-colors'>
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className='md:hidden p-2 hover:bg-primary/10 rounded-lg transition-colors'
          aria-label='Toggle mobile menu'
          aria-expanded={isMobileMenuOpen}>
          <svg
            className='w-6 h-6'
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'>
            <path
              strokeLinecap='round'
              strokeLinejoin='round'
              strokeWidth={2}
              d='M4 6h16M4 12h16M4 18h16'
            />
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className='md:hidden border-t border-primary/10 bg-background'>
          <div className='container mx-auto px-6 py-4 flex flex-col gap-4'>
            {NAVIGATION.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className='text-sm font-medium hover:text-primary transition-colors py-2'
                onClick={() => setIsMobileMenuOpen(false)}>
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
