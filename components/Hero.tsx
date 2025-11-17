"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Text content */}
        <div className="space-y-6">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
            Empowering Innovation, Connecting Opportunities.
          </h1>
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            A secure, transparent platform connecting RCA graduates with global
            donors to showcase their innovations and drive Africa's tech growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/projects/create"
              className="inline-flex items-center justify-center px-8 py-4 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors font-medium text-lg group"
            >
              Show case your project
              <svg
                className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-dark border-2 border-primary-dark rounded-lg hover:bg-gray-50 transition-colors font-medium text-lg group"
            >
              Discover & Fund Projects
              <svg
                className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </Link>
          </div>
        </div>

        {/* Right side - Image */}
        <div className="relative">
          <div className="relative w-full h-[500px] lg:h-[600px]">
            {/* Placeholder for the woman with phone image */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary-light to-primary rounded-3xl flex items-center justify-center">
              <div className="relative w-full h-full flex items-center justify-center">
                {/* Decorative background shape */}
                <div className="absolute inset-0 bg-primary-light/30 rounded-3xl transform rotate-6 scale-105"></div>
                {/* Placeholder for person image - using a gradient as placeholder */}
                <div className="relative z-10 w-3/4 h-4/5 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                  <div className="text-center text-white/80">
                    <svg
                      className="w-32 h-32 mx-auto mb-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                    <p className="text-sm">Hero Image</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Community avatars below image */}
          <div className="flex items-center gap-2 mt-6">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white"
                ></div>
              ))}
            </div>
            <div className="w-10 h-10 rounded-full bg-primary-light border-2 border-white flex items-center justify-center">
              <svg
                className="w-5 h-5 text-primary-dark"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
