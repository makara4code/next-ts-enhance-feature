export default function Loading() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="animate-pulse">
            {/* Navigation skeleton */}
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24 mb-12"></div>

            {/* Header skeleton */}
            <div className="mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-20 mb-4 sm:mb-0"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
              </div>
              <div className="h-12 bg-gray-300 dark:bg-gray-600 rounded w-3/4 mb-6"></div>
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-full mb-2"></div>
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-2/3 mb-8"></div>

              {/* Author skeleton */}
              <div className="flex items-center py-6 border-t border-b border-gray-200 dark:border-gray-700">
                <div className="w-12 h-12 bg-gray-300 dark:bg-gray-600 rounded-full mr-4"></div>
                <div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24 mb-2"></div>
                  <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
                </div>
              </div>
            </div>

            {/* Content skeleton */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 lg:p-12 mb-8">
              <div className="space-y-4">
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-4/5"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>

                <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mt-8 mb-4"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-full"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-4/5"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-5/6"></div>
              </div>
            </div>

            {/* Tags skeleton */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 mb-8">
              <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded w-16 mb-4"></div>
              <div className="flex flex-wrap gap-2">
                <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded-full w-16"></div>
                <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded-full w-20"></div>
                <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded-full w-24"></div>
              </div>
            </div>

            {/* CTA skeleton */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-xl p-8 text-center">
              <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-48 mx-auto mb-4"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-96 mx-auto mb-6"></div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="h-12 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
                <div className="h-12 bg-gray-300 dark:bg-gray-600 rounded w-32"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
