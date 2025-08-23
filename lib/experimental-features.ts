/**
 * Experimental Features Configuration
 * 
 * This utility helps manage experimental features across the application.
 * Features can be conditionally enabled based on environment variables.
 */

export const experimentalConfig = {
  // Environment checks
  isDevelopment: process.env.NODE_ENV === "development",
  isProduction: process.env.NODE_ENV === "production",
  isTest: process.env.NODE_ENV === "test",
  
  // Feature flags
  enableExperimentalFeatures: process.env.ENABLE_EXPERIMENTAL_FEATURES === "true",
  
  // Specific feature flags (can be added as needed)
  enableVerboseLogging: process.env.ENABLE_VERBOSE_LOGGING === "true",
  enablePerformanceMetrics: process.env.ENABLE_PERFORMANCE_METRICS === "true",
  enableDebugMode: process.env.ENABLE_DEBUG_MODE === "true",
} as const;

/**
 * Check if a feature should be enabled based on environment and configuration
 */
export function isFeatureEnabled(feature: keyof typeof experimentalConfig): boolean {
  return experimentalConfig[feature];
}

/**
 * Conditionally execute code based on development mode
 */
export function ifDevelopment<T>(callback: () => T): T | undefined {
  if (experimentalConfig.isDevelopment) {
    return callback();
  }
  return undefined;
}

/**
 * Conditionally execute code based on production mode
 */
export function ifProduction<T>(callback: () => T): T | undefined {
  if (experimentalConfig.isProduction) {
    return callback();
  }
  return undefined;
}

/**
 * Conditionally execute code if experimental features are enabled
 */
export function ifExperimental<T>(callback: () => T): T | undefined {
  if (experimentalConfig.enableExperimentalFeatures) {
    return callback();
  }
  return undefined;
}

/**
 * Development-only console logging
 */
export function devLog(...args: unknown[]): void {
  if (experimentalConfig.isDevelopment && experimentalConfig.enableVerboseLogging) {
    console.log("[DEV]", ...args);
  }
}

/**
 * Performance measurement utility (development only)
 */
export function measurePerformance<T>(
  label: string,
  callback: () => T
): T {
  if (!experimentalConfig.enablePerformanceMetrics) {
    return callback();
  }
  
  const start = performance.now();
  const result = callback();
  const end = performance.now();
  
  console.log(`[PERF] ${label}: ${(end - start).toFixed(2)}ms`);
  return result;
}

/**
 * Feature flag configuration for different environments
 */
export const featureFlags = {
  // Development features
  development: {
    verboseLogging: true,
    performanceMetrics: true,
    debugMode: true,
    hotReload: true,
    sourceMap: true,
  },
  
  // Production features
  production: {
    verboseLogging: false,
    performanceMetrics: false,
    debugMode: false,
    hotReload: false,
    sourceMap: false,
    compression: true,
    minification: true,
  },
  
  // Test features
  test: {
    verboseLogging: false,
    performanceMetrics: false,
    debugMode: true,
    hotReload: false,
    sourceMap: true,
  },
} as const;

/**
 * Get current environment's feature flags
 */
export function getCurrentFeatureFlags() {
  if (experimentalConfig.isDevelopment) return featureFlags.development;
  if (experimentalConfig.isProduction) return featureFlags.production;
  if (experimentalConfig.isTest) return featureFlags.test;
  return featureFlags.development; // fallback
}
