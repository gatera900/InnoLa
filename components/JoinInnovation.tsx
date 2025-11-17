"use client";

import Link from "next/link";

export default function JoinInnovation() {
  return (
    <section className="relative bg-gradient-to-br from-primary-light/20 to-primary/20 py-16 lg:py-24 overflow-hidden">
      {/* Decorative background circle */}
      <div className="absolute right-0 top-0 w-96 h-96 bg-primary-light/30 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute left-0 bottom-0 w-96 h-96 bg-primary/30 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Join the Innovation Movement Today!
          </h2>
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
            Whether you're a graduating RCA student ready to showcase your
            projects and attract the support needed to turn your ideas into
            reality, or a global donor searching for exciting opportunities to
            fund innovative solutions, this platform is your bridge to creating
            real-world impact, fostering innovation, and building the next
            generation of African tech leaders.
          </p>
          <div className="pt-6">
            <Link
              href="/signup"
              className="inline-flex items-center px-8 py-4 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors font-medium text-lg group"
            >
              Get Started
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
      </div>
    </section>
  );
}
