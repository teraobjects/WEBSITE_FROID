# Product Showcase Landing Page

A modern, optimized landing page designed for product showcase with smooth animations and ready for CMS integration.

## Features

✨ **Product Showcase**
- Dynamic product grid with filtering
- Product modal with detailed views
- Responsive design for all devices
- Lazy loading for optimal performance

🎨 **Animations**
- Scroll-triggered animations
- Smooth transitions and hover effects
- Intersection Observer for performance
- Reduced motion support for accessibility

🔌 **CMS Integration Ready**
- Support for multiple headless CMS providers:
  - Contentful
  - Strapi
  - Sanity
  - Prismic
  - WordPress REST API
- Easy configuration via `cms-config.json`
- Fallback to local JSON data

## Quick Start

1. **Clone or download** this repository

2. **Open** `index.html` in your browser or use a local server:
   ```bash
   npm run dev
   # or
   npx serve .
   ```

3. **View** the site at `http://localhost:3000` (or the port shown)

## Project Structure

```
├── index.html              # Main HTML structure
├── styles.css              # All styles and animations
├── script.js               # Main JavaScript functionality
├── products.json           # Product data (CMS fallback)
├── cms-config.json         # CMS configuration
├── cms-integration.js      # CMS integration module
├── package.json            # Project configuration
└── README.md               # This file
```

## CMS Integration

### Setup

1. **Enable CMS** in `cms-config.json`:
   ```json
   {
     "cms": {
       "enabled": true,
       "provider": "contentful"
     }
   }
   ```

2. **Configure your provider** credentials in `cms-config.json`

3. **Enable CMS** in `script.js`:
   ```javascript
   const CONFIG = {
     useCMS: true
   };
   ```

### Supported CMS Providers

#### Contentful
```json
{
  "contentful": {
    "spaceId": "YOUR_SPACE_ID",
    "accessToken": "YOUR_ACCESS_TOKEN",
    "environment": "master"
  }
}
```

#### Strapi
```json
{
  "strapi": {
    "url": "https://your-strapi-instance.com",
    "apiKey": "YOUR_API_KEY"
  }
}
```

#### Sanity
```json
{
  "sanity": {
    "projectId": "YOUR_PROJECT_ID",
    "dataset": "production",
    "apiVersion": "2024-01-01"
  }
}
```

## Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --accent-color: #ec4899;
  /* ... */
}
```

### Products
- **Local**: Edit `products.json`
- **CMS**: Configure your CMS content model to match the expected structure

### Animations
- Adjust animation timing in `script.js` CONFIG
- Modify CSS animations in `styles.css`
- Add new animations using `data-animate` attributes

## Performance Optimizations

- ✅ Lazy loading images
- ✅ Intersection Observer for animations
- ✅ Debounced/throttled scroll events
- ✅ CSS animations (GPU accelerated)
- ✅ Reduced motion support
- ✅ Optimized asset loading

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## SEO Features

- Semantic HTML5 structure
- Meta tags for social sharing
- Open Graph tags
- Twitter Card support
- Accessible markup

## Future Enhancements

- [ ] Add shopping cart functionality
- [ ] Implement search functionality
- [ ] Add product comparison
- [ ] Integrate analytics
- [ ] Add multi-language support
- [ ] Implement A/B testing

## License

MIT License - feel free to use this project for your own purposes.

## Support

For issues or questions, please check the code comments or create an issue in your repository.

---

**Built with ❤️ for modern web experiences**
