# Copilot Instructions for Product Showcase Landing Page

## Project Overview

A modern product showcase landing page with **dual-stack architecture**: vanilla HTML/CSS/JS entry point (`index.html`) and a React version (`index-react.html`). Built with Vite, Tailwind CSS, and supports multiple headless CMS providers for content management.

## Architecture Patterns

### Vanilla Stack (Primary)
- **Entry**: `index.html` → `script.js` (534 lines, main logic)
- **Styling**: `styles.css` (Tailwind + custom animations)
- **Data flow**: Local `products.json` → parsed by `script.js` or CMS integration
- **Key pattern**: Global config object (`CONFIG`) controls features like CMS, animation offsets, and lazy-loading behavior

### React Stack (Secondary)
- **Entry**: `index-react.html` → `src/main.jsx` → `src/App.jsx`
- **Components**: Modular structure in `src/components/` (e.g., `HeroSection.jsx`)
- **Styling**: Tailwind via `src/index.css` + `tailwind.config.js` theme extensions
- **Vite config**: Routes to `index-react.html` as build input

## Critical Integration Points

### CMS Integration Module
- **File**: `cms-integration.js` (447 lines, class-based architecture)
- **How it works**: 
  - `CMSIntegration` class acts as adapter factory
  - Supported providers: Contentful, Strapi, Sanity, Prismic, WordPress REST API
  - Provider-specific implementations as sub-classes (e.g., `ContentfulProvider`)
  - Caching layer with TTL configured in `cms-config.json`
- **Configuration**: `cms-config.json` contains provider credentials and field mappings
- **Activation**: Set `CONFIG.useCMS = true` in `script.js` + enable in `cms-config.json`
- **Data shape expected**: Providers must return products with fields mapped to: `id`, `name`, `category`, `price`, `image`, `features`, `tags`

### Product Data Format
```json
{
  "id": "string|number",
  "name": "string",
  "category": "string (Premium|Standard|etc)",
  "price": "number",
  "image": "url",
  "badge": "New|Bestseller|etc",
  "features": ["string"],
  "tags": ["string"]
}
```

## Key Developer Workflows

### Development
- **Start dev server**: `npm run dev` (Vite, port 3000, auto-opens)
- **Build for production**: `npm run build` (outputs optimized dist/)
- **Preview build**: `npm run preview`

### Configuration Points
- **Animations**: `CONFIG.animationOffset`, `animationDuration` in `script.js`
- **Pagination**: `CONFIG.productsPerPage = 12`
- **CMS**: Toggle `CONFIG.useCMS`, configure `cms-config.json`
- **Theme colors**: Tailwind theme in `tailwind.config.js` (`froid-blue: #295bce`, `froid-yellow: #ffc400`)

## Project-Specific Patterns

### Lazy Loading & Performance
- Intersection Observer pattern for scroll-triggered animations
- Image lazy loading with `lazyLoadOffset: 200` config
- CMS data caching (configurable TTL in `cms-config.json`)

### Animation Convention
- Scroll offset-based triggers (100px default)
- CSS transitions controlled by JavaScript class toggling
- Reduced motion support via media query fallbacks

### Module Organization
- Global scope for vanilla stack (all functions in `script.js`)
- Sections clearly marked with `// ============ FEATURE ============` comments
- CMS as external module loaded conditionally (e.g., `typeof CMSIntegration !== 'undefined'`)

## Common Tasks

### Add New Product Field
1. Update `products.json` schema
2. Add field mapping in `cms-config.json` under `fields.product`
3. Update product render logic in `script.js` (product grid/modal templates)
4. If using CMS, ensure provider returns the field

### Switch CMS Provider
1. Set `cms-config.json`: `provider: "strapi"` (or other)
2. Fill provider credentials in `providers` section
3. Update field mappings if schema differs
4. Set `CONFIG.useCMS = true` in `script.js`

### Update Theme Colors
Edit `tailwind.config.js` in `theme.extend.colors` (must rebuild CSS)

## File Responsibilities

| File | Purpose |
|------|---------|
| `script.js` | All vanilla JS: navbar, product grid, modal, forms, animations, CMS init |
| `styles.css` | Tailwind directives + custom animations (keyframes, transitions) |
| `cms-integration.js` | CMS provider abstraction layer + caching |
| `cms-config.json` | Runtime config for CMS provider selection and credentials |
| `products.json` | Fallback product data (JSON array) |
| `src/App.jsx` | React entry component |
| `vite.config.js` | Vite build config (build input routes) |
| `tailwind.config.js` | Theme customization (colors, fonts) |

## Debugging Tips

- **Products not loading**: Check `CONFIG.useCMS` flag and CMS enabled status in `cms-config.json`
- **Animations not firing**: Verify `animationOffset` matches scroll trigger expectations, check console for Intersection Observer errors
- **CMS fetch fails**: Check provider credentials, CORS if external API, network tab for 401/403
- **React build issues**: Ensure `vite.config.js` input path matches actual file location
