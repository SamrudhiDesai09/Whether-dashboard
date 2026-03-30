# Weather Analytics Dashboard

A comprehensive React-based weather application with analytics, charts, and user authentication.

## Features

- 🌤️ Real-time weather data for multiple cities
- 🔍 City search with autocomplete
- 📊 Interactive charts and forecasts
- 🌙 Dark mode support
- 👤 Google authentication
- 💾 API response caching
- 📱 Responsive design

## Setup Instructions

### 1. OpenWeatherMap API

1. Sign up at [OpenWeatherMap](https://openweathermap.org/api)
2. Get your free API key
3. Replace `YOUR_API_KEY` in `src/services/weatherApi.js` with your key

### 2. Firebase Authentication (for Google Login)

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project or select an existing one
3. Enable Authentication:
   - Go to Authentication → Sign-in method
   - Enable "Google" as a sign-in provider
4. Add a web app:
   - Go to Project settings → General → Your apps
   - Click "Add app" → Web app (</>)
   - Register your app with a nickname
5. Copy the Firebase config:
   - In the Firebase config object shown, copy all the values
   - Replace the values in `src/firebase.js` with your actual config

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the App

```bash
npm start
```

## Firebase Config Example

Your `src/firebase.js` should look like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyCXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456"
};
```

## Architecture Notes

**Current Implementation**: Uses modals for different views (dashboard, details, settings, login) for a single-page experience.

**Page Components**: The `pages/` folder contains component versions of each view, ready for implementation with React Router if you want traditional page navigation instead of modals.

To implement routing:
1. Install React Router: `npm install react-router-dom`
2. Set up routes in `App.js`
3. Replace modal calls with navigation

## Features Overview

- **Dashboard**: Shows weather cards for your favorite cities
- **Search**: Search for cities to view details (autocomplete) or add directly to favorites
- **Details**: Click any city card for 5-day forecast and charts
- **Favorites**: Click heart icons on city cards to add/remove favorites
- **Settings**: Toggle between Celsius/Fahrenheit and dark/light mode
- **Authentication**: Sign in with Google to access personalized features

## Project Structure

```
src/
├── components/     # Reusable UI components
│   ├── CityCard.js
│   ├── SearchBar.js
│   ├── DetailsModal.js
│   ├── SettingsModal.js
│   └── LoginModal.js
├── pages/          # Page components (for future routing)
│   ├── Dashboard.js
│   ├── Details.js
│   ├── Settings.js
│   └── Login.js
├── redux/          # State management
│   ├── store.js
│   ├── weatherSlice.js
│   ├── favoritesSlice.js
│   └── settingsSlice.js
├── services/       # API services
│   └── weatherApi.js
├── firebase.js     # Firebase configuration
└── App.js
```

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App (irreversible)

Enjoy your weather dashboard! 🌤️

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
