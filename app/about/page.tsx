import Link from "next/link";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        {/* Navigation */}
        <nav className="mb-12">
          <Link
            href="/"
            className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Home
          </Link>
        </nav>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-8">
            About Us
          </h1>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 mb-8">
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Welcome to our Next.js application! We're passionate about
              creating modern, fast, and user-friendly web experiences using the
              latest technologies.
            </p>

            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Our application is built with Next.js 15, React 19, and Tailwind
              CSS, providing you with a seamless and responsive experience
              across all devices.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
              <div className="p-6 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Our Mission
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  To deliver exceptional web experiences that are fast,
                  accessible, and delightful to use.
                </p>
              </div>

              <div className="p-6 bg-green-50 dark:bg-green-900/20 rounded-lg">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  Our Values
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  We believe in clean code, modern design, and putting user
                  experience at the center of everything we build.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
