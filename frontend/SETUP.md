# Frontend Setup Guide

## Prerequisites

- Node.js 18.x or higher
- npm (comes with Node.js)

## Installation Steps

### 1. Install Dependencies

Navigate to the frontend directory and run:

```bash
npm install
```

This will install all required packages including:

- React 18
- Vite (build tool)
- TailwindCSS (styling)
- Framer Motion (animations)
- Axios (API calls)
- jsPDF (PDF generation)
- Localforage (local storage)
- Lucide React (icons)

### 2. Configure Environment (Optional)

Create a `.env` file in the frontend directory if you want to customize the API URL:

```env
VITE_API_URL=http://localhost:8000
```

By default, the app uses Vite's proxy configuration to connect to the backend.

### 3. Start Development Server

```bash
npm run dev
```

The frontend will start at: `http://localhost:3000`

Your browser should automatically open, or you can manually navigate to the URL.

## Available Scripts

### Development

```bash
npm run dev
```

Starts the development server with hot module replacement (HMR).

### Build for Production

```bash
npm run build
```

Creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

Previews the production build locally.

## Features Overview

### 1. Assessment Form

- Input fields for child's information
- Interactive sliders for behavioral assessments (1-5 scale)
- Real-time form validation
- Responsive design for mobile and desktop

### 2. AI Analysis

- Connects to backend API
- Loading states with animations
- Error handling with user-friendly messages
- Automatic retry logic

### 3. Results Display

- Clean, organized presentation of AI recommendations
- Focus areas highlighted with color coding
- Therapy goals numbered and formatted
- Suggested activities with icons
- Assessment summary with visual indicators

### 4. PDF Generation

- Client-side PDF creation using jsPDF
- Professional formatting with headers and sections
- Includes all assessment data and recommendations
- Auto-downloads with descriptive filename

### 5. Local Storage

- Saves assessments to browser's IndexedDB
- Persistent storage across sessions
- Can retrieve saved assessments later
- Privacy-friendly (all data stays on device)

### 6. Responsive Design

- Mobile-first approach
- Works on phones, tablets, and desktops
- Touch-friendly interface
- Smooth animations and transitions

## Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── AssessmentForm.jsx    # Main form component
│   │   ├── ResultsDisplay.jsx     # Results presentation
│   │   └── PDFGenerator.jsx       # PDF generation logic
│   ├── services/
│   │   ├── api.js                 # API communication
│   │   └── storage.js             # Local storage utilities
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # App entry point
│   └── index.css                  # Global styles
├── index.html                     # HTML template
├── package.json                   # Dependencies
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind CSS config
└── postcss.config.js              # PostCSS config
```

## Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom colors here
      }
    }
  }
}
```

### Fonts

Edit `frontend/index.html` to change the font import:

```html
<link
  href="https://fonts.googleapis.com/css2?family=YourFont&display=swap"
  rel="stylesheet"
/>
```

Then update `tailwind.config.js`:

```javascript
fontFamily: {
  sans: ['YourFont', 'sans-serif'],
}
```

## Troubleshooting

### Issue: npm install fails

**Solution**:

- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Issue: Port 3000 already in use

**Solution**:

- Kill the process using port 3000
- Or change the port in `vite.config.js`:

```javascript
server: {
  port: 3001, // Use different port
}
```

### Issue: API connection errors

**Solution**:

- Make sure backend is running on port 8000
- Check CORS settings in backend
- Verify API URL in `.env` or proxy config

### Issue: Styling not working

**Solution**:

- Restart the dev server
- Clear browser cache
- Check console for CSS errors

### Issue: PDF download not working

**Solution**:

- Check browser's download settings
- Allow popups and downloads
- Try in different browser

## Browser Support

- Chrome/Edge: Latest 2 versions ✅
- Firefox: Latest 2 versions ✅
- Safari: Latest 2 versions ✅
- Mobile browsers: iOS Safari, Chrome Mobile ✅

## Performance Tips

1. **Images**: If you add images, use WebP format
2. **Code splitting**: Vite automatically handles this
3. **Lazy loading**: Large components can be lazy loaded
4. **Bundle size**: Run `npm run build` to check bundle size

## Development Tips

1. **Hot Reload**: Vite provides instant updates without full page reload
2. **DevTools**: Use React DevTools browser extension
3. **Console**: Check browser console for errors and warnings
4. **Network Tab**: Monitor API calls in browser DevTools

## Building for Production

```bash
# Build the app
npm run build

# The output will be in the `dist` folder
# You can deploy this folder to any static hosting service:
# - Netlify
# - Vercel
# - GitHub Pages
# - AWS S3
# - Any web server
```

## Deployment

### Netlify

1. Connect your GitHub repository
2. Build command: `npm run build`
3. Publish directory: `dist`

### Vercel

1. Import your GitHub repository
2. Vercel auto-detects Vite configuration
3. Deploy!

### Custom Server

1. Build the project: `npm run build`
2. Copy `dist` folder to your server
3. Configure web server to serve `index.html` for all routes
