# Next.js Canary App

A modern, high-performance web application built with cutting-edge technologies including Next.js 15, React 19, Tailwind CSS v4, and TypeScript. This project showcases a content-first architecture with MDX-powered articles and static site generation.

## 🚀 Tech Stack

### Core Technologies

- **[Next.js 15.5.0](https://nextjs.org)** - Full-stack React framework with App Router
- **[React 19.1.0](https://react.dev)** - Latest React with Server Components support
- **[TypeScript 5.9.2](https://www.typescriptlang.org)** - Static type checking with strict mode
- **[Turbopack](https://turbo.build/pack)** - Rust-based bundler for faster builds

### Content Management & Processing

- **[next-mdx-remote 5.0.0](https://github.com/hashicorp/next-mdx-remote)** - Dynamic MDX processing with RSC support
- **[gray-matter 4.0.3](https://github.com/jonschlinkert/gray-matter)** - Frontmatter parsing for article metadata
- **[rehype-prism-plus 2.0.1](https://github.com/timlrx/rehype-prism-plus)** - Enhanced syntax highlighting
- **[PrismJS 1.30.0](https://prismjs.com)** - Core syntax highlighting library

### Styling & Design

- **[Tailwind CSS 4.0](https://tailwindcss.com)** - Utility-first CSS with Oxide engine
- **[PostCSS 8.4.31](https://postcss.org)** - CSS processing and transformation
- **[Geist Font Family](https://vercel.com/font)** - Optimized typography with Next.js font loading

### Development Tools

- **[Biome 2.2.0](https://biomejs.dev)** - All-in-one linting, formatting, and code analysis
- **[TypeScript Definitions](https://www.typescriptlang.org)** - Complete type safety across the stack

## 🏗️ Architecture

### App Router Structure

```text
app/
├── layout.tsx          # Root layout with font optimization
├── page.tsx           # Homepage
├── globals.css        # Global styles and custom utilities
├── about/
│   └── page.tsx       # About page
└── articles/
    ├── page.tsx       # Articles listing
    └── [slug]/
        ├── page.tsx   # Dynamic article pages
        └── loading.tsx # Loading UI
```

### Content Architecture

```text
content/
└── articles/
    ├── nextjs-15-released.mdx
    ├── react-19-features.mdx
    └── tailwind-css-v4-beta.mdx
```

### Component Structure

```text
components/
├── mdx-components.tsx      # MDX component mappings
├── mdx-content-static.tsx  # Server-side MDX rendering
├── mdx-content.tsx         # Client-side MDX rendering
├── code-block.tsx          # Enhanced code blocks
└── copy-button.tsx         # Copy functionality
```

## ✨ Key Features

### Static Site Generation (SSG)

- **Pre-rendered Articles**: All article pages are statically generated at build time
- **Dynamic Routes**: Uses `generateStaticParams()` for optimal performance
- **SEO Optimization**: Automatic metadata generation with `generateMetadata()`

### Content Management

- **MDX Support**: Rich content with React components embedded in Markdown
- **Frontmatter**: Structured metadata for articles (title, date, author, tags)
- **Syntax Highlighting**: Enhanced code blocks with Prism.js integration

### Performance Optimizations

- **Turbopack**: Lightning-fast builds and hot reloading
- **Tailwind v4 Oxide**: Rust-based CSS generation with JIT compilation
- **Font Optimization**: Automatic font loading with zero layout shift
- **Image Optimization**: Next.js automatic image optimization

### Developer Experience

- **Type Safety**: Full TypeScript integration with strict mode
- **Code Quality**: Biome for consistent linting and formatting
- **Hot Reloading**: Instant feedback during development
- **Path Aliases**: Clean imports with `@/*` mapping

## 🛠️ Getting Started

### Prerequisites

- Node.js 18.18.0 or higher
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd next-canary-app
   ```

2. Install dependencies:

   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📝 Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack
- `npm start` - Start production server
- `npm run lint` - Run Biome linter
- `npm run format` - Format code with Biome

## 📚 Content Management

### Adding New Articles

1. Create a new `.mdx` file in `content/articles/`:

   ```mdx
   ---
   title: "Your Article Title"
   date: "2024-01-15"
   author: "Author Name"
   category: "Technology"
   excerpt: "Brief description of the article"
   readTime: 5
   tags: ["Next.js", "React", "TypeScript"]
   ---

   # Your Article Content

   Write your content here with full MDX support...
   ```

2. The article will be automatically:
   - Added to the articles listing
   - Generated as a static page
   - Indexed for SEO
   - Styled with the prose utilities

### Customizing Styles

The project uses Tailwind CSS v4 with custom prose utilities defined in `app/globals.css`. You can customize:

- Typography scales
- Color schemes
- Dark mode variants
- Code block themes

## 🎨 Styling System

### Tailwind CSS v4 Features

- **Oxide Engine**: Rust-based CSS generation for 10-100x faster builds
- **Zero Config**: Automatic project detection and configuration
- **JIT Compilation**: Only generates CSS for classes you actually use
- **Modern CSS**: Container queries, cascade layers, and CSS Grid support

### Custom Utilities

- **Prose Classes**: Custom typography utilities for article content
- **Dark Mode**: Automatic dark mode support with CSS variables
- **Code Highlighting**: VS Code-inspired syntax highlighting themes

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to [Vercel](https://vercel.com)
3. Deploy automatically with zero configuration

### Other Platforms

The app generates static files and can be deployed to any static hosting service:

- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Cloudflare Pages

## 🔧 Configuration

### Next.js Configuration

```typescript
// next.config.ts
const nextConfig: NextConfig = {
  typedRoutes: true,        // Type-safe navigation
  experimental: {
    typedEnv: true,         // Type-safe environment variables
  },
};
```

### TypeScript Configuration

- Strict mode enabled
- Path aliases configured
- Next.js plugin integrated
- Modern ES2017 target

### Biome Configuration

- Next.js and React specific rules
- Import organization enabled
- Git integration for better workflows
- CSS-specific rule overrides

## 📖 Learn More

### Next.js Resources

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features and API
- [App Router Guide](https://nextjs.org/docs/app) - Deep dive into the App Router
- [Next.js 15 Release Notes](https://nextjs.org/blog/next-15) - Latest features and improvements

### React Resources

- [React 19 Documentation](https://react.dev) - Latest React features
- [Server Components](https://react.dev/reference/rsc/server-components) - Understanding RSC

### Styling Resources

- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs) - Latest Tailwind features
- [Tailwind CSS v4 Beta](https://tailwindcss.com/blog/tailwindcss-v4-beta) - New features and migration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
