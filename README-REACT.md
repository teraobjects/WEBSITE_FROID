# Froid AI Field Service - React Hero Section

This project includes a pixel-perfect, responsive React + Tailwind hero section with Framer Motion animations.

## Features

✅ **Blue curved gradient background** with 10px rounded corners on all edges  
✅ **Centered headline** "One-stop App for hassle-free service" with yellow underline  
✅ **Floating white feature icons** with smooth animations  
✅ **Top navigation** with logo and Contact Us button  
✅ **Framer Motion animations** for smooth transitions  
✅ **Mobile-friendly** responsive layout  

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **To run the React version:**
   
   Option A: Temporarily rename files (recommended for development)
   ```bash
   # Backup original HTML
   mv index.html index-original.html
   mv index-react.html index.html
   
   # Start dev server
   npm run dev
   ```

   Option B: Use Vite's build with custom entry
   ```bash
   npm run dev -- --config vite.config.js
   ```

   The app will open at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **To restore original HTML version:**
   ```bash
   mv index.html index-react.html
   mv index-original.html index.html
   ```

## Project Structure

```
├── src/
│   ├── components/
│   │   └── HeroSection.jsx    # Main hero component
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # React entry point
│   └── index.css               # Tailwind CSS imports
├── assets/                     # Images and assets
├── index-react.html            # HTML entry point for React app
├── tailwind.config.js         # Tailwind configuration
├── vite.config.js             # Vite configuration
└── package.json                # Dependencies

```

## Technologies Used

- **React 18** - UI library
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Vite** - Build tool and dev server

## Component Features

### HeroSection Component

- Fixed navigation bar with scroll effects
- Animated hero text with yellow underline
- 6 floating icons with connecting lines
- Smooth entrance animations
- Responsive design for all screen sizes

## Customization

### Colors
Edit `tailwind.config.js` to customize colors:
- `froid-blue`: #295bce
- `froid-yellow`: #ffc400

### Animations
Modify animation delays and durations in `HeroSection.jsx`:
- Icon animations: `iconVariants`
- Text animations: `textVariants`
- Container animations: `containerVariants`

## Notes

- The original HTML/CSS version is preserved in `index.html`
- The React version uses `index-react.html` as entry point
- Assets are served from the `assets/` directory
- Logo path: `/assets/froid-logo.png`
