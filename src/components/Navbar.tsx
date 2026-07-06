'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Menu, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/', label: 'Mission' },
  { href: '/donate', label: 'Sponsor a Journey' },
  { href: '/register', label: 'Request Assistance' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[oklch(0.35_0.14_248)] shadow-md group-hover:shadow-lg transition-shadow">
            <span className="text-white font-black text-sm tracking-tight">HB</span>
          </div>
          <div>
            <span className="block text-[oklch(0.15_0.06_248)] font-black text-lg leading-tight tracking-tight">
              HomeBridge
            </span>
            <span className="block text-[oklch(0.50_0.04_240)] text-[11px] font-medium leading-none">
              Building Bridges Home
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? 'bg-[oklch(0.35_0.14_248)] text-white'
                    : 'text-[oklch(0.25_0.06_248)] hover:bg-[oklch(0.93_0.02_240)] hover:text-[oklch(0.15_0.06_248)]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="hidden md:flex items-center gap-3">
          <Link href="/donate">
            <Button className="bg-[oklch(0.45_0.20_22)] hover:bg-[oklch(0.40_0.20_22)] text-white font-bold text-sm rounded-xl px-5 flex items-center gap-1.5 shadow-md hover:shadow-lg transition-all">
              <Heart className="w-4 h-4 fill-white/20" />
              Donate Now
            </Button>
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 rounded-lg text-[oklch(0.25_0.06_248)] hover:bg-gray-100 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-6 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-2.5 rounded-lg text-sm font-semibold text-[oklch(0.25_0.06_248)] hover:bg-[oklch(0.93_0.02_240)] transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
            <Link href="/donate" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-[oklch(0.45_0.20_22)] text-white font-bold">
                <Heart className="w-4 h-4" /> Donate Now
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
