"use client";

export default function DownloadApp() {
  return (
    <section className="bg-gray-50 py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-900">
          Download Our App
        </h2>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Content */}
          <div className="space-y-6">
            <h3 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Your Gateway To Tech Opportunities
            </h3>
            <p className="text-xl font-bold text-gray-900">
              Stay Connected anywhere, anytime
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Discover groundbreaking projects from RCA graduates, follow their
              journeys from idea to impact, track real-time funding progress,
              and contribute directly to the next generation of African
              innovators – all from the convenience of your mobile device.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors font-medium"
              >
                <svg
                  className="w-6 h-6 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.96-3.24-1.44-1.41-.62-2.72-1.2-3.84-2.33C5.24 15.28 4 13.14 4 10.94c0-2.2 1.24-4.34 3.89-5.97 1.12-1.13 2.43-1.71 3.84-2.33 1.16-.48 2.15-.94 3.24-1.44 1.03-.48 2.1-.55 3.08.4 1.78 1.72 3.96 4.12 5.78 6.95 1.82 2.83 2.41 5.64 1.19 7.49-.95 1.41-2.43 2.24-3.83 3.08zm-2.03-3.49c.5-.46.73-1.11.65-1.85-.08-.74-.5-1.38-1.15-1.85-.65-.47-1.5-.73-2.35-.73s-1.7.26-2.35.73c-.65.47-1.07 1.11-1.15 1.85-.08.74.15 1.39.65 1.85.5.46 1.2.73 1.9.73s1.4-.27 1.9-.73zm-5.78-7.9c-.5.46-.73 1.11-.65 1.85.08.74.5 1.38 1.15 1.85.65.47 1.5.73 2.35.73s1.7-.26 2.35-.73c.65-.47 1.07-1.11 1.15-1.85.08-.74-.15-1.39-.65-1.85-.5-.46-1.2-.73-1.9-.73s-1.4.27-1.9.73z" />
                </svg>
                Download on the App Store
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary-dark text-white rounded-lg hover:bg-primary transition-colors font-medium"
              >
                <svg
                  className="w-6 h-6 mr-2"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.5,12.92 20.16,13.19L16.81,15.12L14.54,12.85L16.81,10.81L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                </svg>
                GET IT ON Google Play
              </a>
            </div>
          </div>

          {/* Right side - Phone mockups */}
          <div className="relative">
            <div className="relative flex items-center justify-center">
              {/* Back phone */}
              <div className="absolute right-0 top-8 w-48 h-[500px] bg-gray-800 rounded-[2.5rem] p-2 shadow-2xl transform rotate-12 z-10">
                <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
                  <div className="bg-gray-100 p-4 space-y-3">
                    <div className="h-10 bg-gray-200 rounded-lg"></div>
                    <div className="space-y-2">
                      <div className="h-6 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-6 bg-gray-200 rounded w-1/2"></div>
                    </div>
                    <div className="grid grid-cols-3 gap-2 mt-4">
                      {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div
                          key={i}
                          className="aspect-square bg-gray-200 rounded-lg"
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {/* Front phone */}
              <div className="relative w-56 h-[580px] bg-gray-800 rounded-[2.5rem] p-2 shadow-2xl transform -rotate-6 z-20">
                <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden">
                  <div className="bg-white p-4 space-y-4">
                    <div className="h-12 bg-gray-100 rounded-lg flex items-center px-4">
                      <div className="h-6 w-6 bg-gray-300 rounded mr-2"></div>
                      <div className="h-4 bg-gray-200 rounded flex-1"></div>
                    </div>
                    <div className="flex gap-2 overflow-x-auto pb-2">
                      {["Fintech", "Edutech", "Healthtech"].map((cat) => (
                        <div
                          key={cat}
                          className="px-4 py-2 bg-primary-light text-primary-dark rounded-full text-sm font-medium whitespace-nowrap"
                        >
                          {cat}
                        </div>
                      ))}
                    </div>
                    <div className="bg-gray-100 rounded-xl p-4 space-y-2">
                      <div className="aspect-video bg-primary-light rounded-lg"></div>
                      <div className="font-bold text-gray-900">MicroGuard</div>
                      <div className="text-sm text-gray-600">
                        Health monitoring solution
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
