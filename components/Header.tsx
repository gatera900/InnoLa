"use client";

import Link from "next/link";
import { useState } from "react";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <div className="text-3xl font-bold">
              <span className="text-primary-dark relative">
                R{/* Plant sprout decoration */}
                <span className="absolute -top-1 -right-1 text-primary text-lg">
                  🌱
                </span>
              </span>
              <span className="text-gray-900">-seeds</span>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-primary-dark font-medium hover:text-primary transition-colors border-b-2 border-primary-dark pb-1"
            >
              Home
            </Link>
            <Link
              href="/app"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Our App
            </Link>
            <Link
              href="/services"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Services
            </Link>
            <Link
              href="/projects"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Explore Projects
            </Link>
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <Link
              href="/login"
              className="px-6 py-2.5 bg-primary-light text-white rounded-lg hover:bg-primary transition-colors font-medium"
            >
              Login
            </Link>
            <Link
              href="/signup"
              className="px-6 py-2.5 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors font-medium"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/" className="block text-primary-dark font-medium">
              Home
            </Link>
            <Link href="/app" className="block text-gray-700">
              Our App
            </Link>
            <Link href="/services" className="block text-gray-700">
              Services
            </Link>
            <Link href="/projects" className="block text-gray-700">
              Explore Projects
            </Link>
            <div className="pt-4 space-y-2">
              <Link
                href="/login"
                className="block px-4 py-2 bg-primary-light text-white rounded-lg text-center font-medium"
              >
                Login
              </Link>
              <Link
                href="/signup"
                className="block px-4 py-2 bg-primary-dark text-white rounded-lg text-center font-medium"
              >
                Get Started
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
