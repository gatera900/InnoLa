"use client";

import Link from "next/link";

export default function WhatWeOffer() {
  const offerings = [
    {
      title: "Empower RCA Graduates",
      description:
        "The platform gives graduates a place to showcase their tech solutions, gain visibility, and attract support for real-world impact.",
      position: "bottom",
    },
    {
      title: "Connect with Global Donors",
      description:
        "It links RCA innovators with individuals and organizations around the world who are ready to fund and follow their progress.",
      position: "middle",
    },
    {
      title: "Promote Transparency & Impact",
      description:
        "Every project is verified by RCA, ensuring that funding is secure, transparent, and used to drive genuine innovation.",
      position: "top",
    },
  ];

  return (
    <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        {/* Left side - Content */}
        <div className="space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
            What We Offer
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            This platform was created to empower Rwanda Coding Academy (RCA)
            graduates by giving them a space to share their innovative projects,
            connect with global donors, and bring their ideas to life. It serves
            as a transparent bridge between young innovators and supporters who
            believe in Africa's growing tech potential.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center px-8 py-4 bg-primary-light text-white rounded-lg hover:bg-primary transition-colors font-medium text-lg group"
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

        {/* Right side - Infographic */}
        <div className="relative h-[500px]">
          {/* Wavy connecting line */}
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox="0 0 200 500"
            preserveAspectRatio="none"
          >
            <path
              d="M 100 450 Q 100 300 100 250 Q 100 200 100 50"
              stroke="url(#gradient)"
              strokeWidth="4"
              fill="none"
              className="drop-shadow-lg"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#90EE90" />
                <stop offset="50%" stopColor="#228B22" />
                <stop offset="100%" stopColor="#006400" />
              </linearGradient>
            </defs>
          </svg>

          {/* Nodes */}
          {offerings.map((offering, index) => {
            const positions = {
              bottom: "bottom-0",
              middle: "top-1/2 -translate-y-1/2",
              top: "top-0",
            };

            return (
              <div
                key={index}
                className={`absolute left-1/2 -translate-x-1/2 ${
                  positions[offering.position as keyof typeof positions]
                } w-64`}
              >
                <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-primary-light">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-primary-light rounded-full flex items-center justify-center">
                      <svg
                        className="w-6 h-6 text-primary-dark"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-lg text-gray-900 mb-2">
                        {offering.title}
                      </h3>
                      <p className="text-sm text-gray-700">
                        {offering.description}
                      </p>
                    </div>
                  </div>
                </div>
                {/* Connection point */}
                <div className="absolute left-1/2 -translate-x-1/2 -top-3 w-6 h-6 bg-primary rounded-full border-4 border-white shadow-md"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
