"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 lg:py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Logo and Tagline */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="text-2xl font-bold">
                <span className="text-primary-light">R</span>
                <span className="text-white">-seeds</span>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Empowering graduates. Supporting innovation. Building Africa's
              next generation of tech leaders.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="hover:text-primary-light transition-colors text-sm"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/donate"
                  className="hover:text-primary-light transition-colors text-sm"
                >
                  Donate
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="hover:text-primary-light transition-colors text-sm"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary-light transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/projects"
                  className="hover:text-primary-light transition-colors text-sm"
                >
                  Explore Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-primary-light transition-colors text-sm"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/donate"
                  className="hover:text-primary-light transition-colors text-sm"
                >
                  Donate
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-primary-light transition-colors text-sm"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="hover:text-primary-light transition-colors text-sm"
                >
                  Terms & Conditions
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              Sign up to our News Letter
            </h3>
            <form className="space-y-3">
              <input
                type="email"
                placeholder="email address..."
                className="w-full px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-lg focus:outline-none focus:border-primary-light transition-colors text-sm"
              />
              <button
                type="submit"
                className="w-full px-6 py-2.5 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors font-medium text-sm uppercase"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm">
          <p>2025 R-seeds. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
