# Drew's Portfolio

A modern React portfolio with an animated loader and welcome screen.

## Features

- **1-100% Loader**: Smooth animated loading progress bar
- **Welcome Screen**: 5-second animated welcome screen with red blurred background effects
- **Responsive Design**: Works on all screen sizes

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

## Customization

- **Loader Speed**: Adjust the interval in `src/App.jsx` (line 15)
- **Welcome Duration**: Change the timeout in `src/App.jsx` (line 28)
- **Colors**: Modify CSS files in `src/components/`
- **Text**: Update the welcome message in `src/components/WelcomeScreen.jsx`

## Structure

```
├── src/
│   ├── components/
│   │   ├── Loader.jsx          # Loading progress bar component
│   │   ├── Loader.css
│   │   ├── WelcomeScreen.jsx   # Animated welcome screen
│   │   └── WelcomeScreen.css
│   ├── App.jsx                 # Main app logic
│   ├── App.css
│   ├── main.jsx                # Entry point
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## Next Steps

Add your portfolio content in the main section of `src/App.jsx` where it says "Your portfolio will go here..."
