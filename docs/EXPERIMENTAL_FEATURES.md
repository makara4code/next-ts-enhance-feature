# Experimental Features Guide

This guide explains how to use and configure experimental features in your Next.js application.

## Overview

The application includes a comprehensive system for conditionally enabling experimental features based on the environment and configuration flags. This allows you to:

- Enable debugging features only in development
- Test new features safely without affecting production
- Fine-tune performance optimizations per environment
- Easily toggle features on/off without code changes

## Configuration

### Environment Variables

Add these variables to your `.env.local` file:

```bash
# Main toggle for experimental features
ENABLE_EXPERIMENTAL_FEATURES=true

# Granular controls
ENABLE_VERBOSE_LOGGING=true
ENABLE_PERFORMANCE_METRICS=true
ENABLE_DEBUG_MODE=true
```

### Next.js Configuration

The `next.config.ts` file automatically applies different configurations based on:

- **Environment** (`development`, `production`, `test`)
- **Feature flags** (from environment variables)

#### Development-Only Features

When `NODE_ENV=development` and `ENABLE_EXPERIMENTAL_FEATURES=true`:

- **Verbose Logging**: Detailed request/response logging
- **Package Import Optimization**: For common UI libraries
- **Instrumentation Hook**: For debugging and monitoring
- **Disabled CSS Optimization**: Faster development builds
- **Source Maps**: Better debugging experience

#### Production-Only Features

When `NODE_ENV=production`:

- **CSS Optimization**: Minified and optimized CSS
- **Stale Times**: Intelligent caching strategies
- **Bundle Optimization**: Reduced bundle sizes
- **Compression**: Gzip/Brotli compression
- **File Tracing**: Optimized deployment bundles

## Usage in Code

### Import the Utilities

```typescript
import {
  experimentalConfig,
  isFeatureEnabled,
  ifDevelopment,
  ifProduction,
  ifExperimental,
  devLog,
  measurePerformance,
  getCurrentFeatureFlags
} from "@/lib/experimental-features";
```

### Basic Feature Checks

```typescript
// Check if we're in development
if (experimentalConfig.isDevelopment) {
  console.log("Development mode active");
}

// Check if experimental features are enabled
if (experimentalConfig.enableExperimentalFeatures) {
  // Enable experimental functionality
}

// Check specific feature flags
if (isFeatureEnabled('enableVerboseLogging')) {
  console.log("Verbose logging enabled");
}
```

### Conditional Execution

```typescript
// Execute code only in development
ifDevelopment(() => {
  console.log("This only runs in development");
});

// Execute code only in production
ifProduction(() => {
  // Production-specific optimizations
});

// Execute code only if experimental features are enabled
ifExperimental(() => {
  // Experimental functionality
});
```

### Development Logging

```typescript
// This will only log if in development and verbose logging is enabled
devLog("User action:", { userId: 123, action: "click" });
```

### Performance Measurement

```typescript
// Measure performance of code blocks (development only)
const result = measurePerformance("Database query", () => {
  return database.query("SELECT * FROM users");
});
```

### Feature Flags

```typescript
// Get current environment's feature flags
const flags = getCurrentFeatureFlags();

if (flags.verboseLogging) {
  console.log("Verbose logging is enabled for this environment");
}
```

## Examples

### Component with Experimental Features

```typescript
import { experimentalConfig, devLog, ifExperimental } from "@/lib/experimental-features";

export default function MyComponent() {
  devLog("MyComponent rendered");

  const experimentalFeature = ifExperimental(() => {
    return "This feature is experimental!";
  });

  return (
    <div>
      <h1>My Component</h1>
      {experimentalFeature && (
        <div className="experimental-badge">
          {experimentalFeature}
        </div>
      )}
    </div>
  );
}
```

### API Route with Performance Monitoring

```typescript
import { measurePerformance, devLog } from "@/lib/experimental-features";

export async function GET() {
  devLog("API route called");

  const data = await measurePerformance("Database fetch", async () => {
    // Simulate database call
    await new Promise(resolve => setTimeout(resolve, 100));
    return { users: [] };
  });

  return Response.json(data);
}
```

## Best Practices

### 1. Use Environment-Specific Features

- Enable debugging features only in development
- Use performance optimizations only in production
- Keep experimental features toggleable

### 2. Gradual Feature Rollout

```typescript
// Start with development only
if (experimentalConfig.isDevelopment) {
  enableNewFeature();
}

// Later, enable for all environments with a flag
if (experimentalConfig.enableExperimentalFeatures) {
  enableNewFeature();
}

// Finally, enable for everyone
enableNewFeature();
```

### 3. Performance Monitoring

```typescript
// Monitor performance of critical paths
const criticalData = measurePerformance("Critical operation", () => {
  return performCriticalOperation();
});
```

### 4. Clean Logging

```typescript
// Use devLog instead of console.log for development-only logs
devLog("Debug info:", debugData);

// This won't clutter production logs
```

## Troubleshooting

### Features Not Working

1. Check your `.env.local` file has the correct variables
2. Restart your development server after changing environment variables
3. Verify `NODE_ENV` is set correctly

### Performance Issues

1. Disable experimental features in production if they cause issues
2. Use performance measurement to identify bottlenecks
3. Check Next.js configuration for conflicting settings

### Logging Issues

1. Ensure `ENABLE_VERBOSE_LOGGING=true` in development
2. Check browser console and terminal output
3. Verify imports are correct

## Adding New Experimental Features

1. Add the feature flag to `lib/experimental-features.ts`
2. Update the environment variables in `.env.example`
3. Add the feature logic with conditional checks
4. Document the new feature in this guide

Example:

```typescript
// In lib/experimental-features.ts
export const experimentalConfig = {
  // ... existing config
  enableNewFeature: process.env.ENABLE_NEW_FEATURE === "true",
};

// In your component
if (experimentalConfig.enableNewFeature) {
  // New feature logic
}
```
