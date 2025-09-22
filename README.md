# React Native TV App

A cross-platform TV application built with React Native and Expo that works on Android TV, Fire TV, tvOS, and web.

## Features

- 🎬 **Cross-Platform**: Works on Android TV, Fire TV, tvOS, and web
- 📱 **Drawer Navigation**: TV-optimized drawer navigation with focus management
- 🎭 **Hero Header**: Beautiful hero section with featured content
- 📺 **Content Grid**: Horizontal scrolling content sections
- 🎯 **TV Focus**: Optimized for TV remote navigation
- 🌙 **Dark Theme**: Modern dark UI design
- 📱 **Responsive**: Adapts to different screen sizes

## Screens

- **Home**: Hero header with featured content and content grid
- **Movies**: Movie categories with horizontal scrolling
- **TV Shows**: TV show categories with season information
- **Settings**: App settings and preferences

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- For Android TV: Android Studio with TV emulator
- For tvOS: Xcode with Apple TV simulator
- For web: Modern web browser

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd react-native-tv
```

2. Install dependencies:
```bash
npm install
# or
yarn install
```

3. Start the development server:
```bash
npm start
# or
yarn start
```

### Running on Different Platforms

#### Web
```bash
npm run web
```

#### Android TV
1. Start an Android TV emulator
2. Run: `npm run android`

#### tvOS
1. Open Xcode
2. Run: `npm run ios`

## Project Structure

```
src/
├── components/          # Reusable components
│   └── CustomDrawerContent.tsx
├── screens/            # Screen components
│   ├── HomeScreen.tsx
│   ├── MoviesScreen.tsx
│   ├── TVShowsScreen.tsx
│   └── SettingsScreen.tsx
├── utils/              # Utility functions
│   └── TVFocusManager.ts
└── types/              # TypeScript type definitions
```

## TV Navigation

The app includes TV-optimized navigation with:

- Focus management for TV remotes
- Keyboard navigation support
- Touch-friendly UI elements
- Proper focus indicators

## Customization

### Adding New Screens

1. Create a new screen component in `src/screens/`
2. Add the screen to the drawer navigator in `App.tsx`
3. Update the drawer items in `CustomDrawerContent.tsx`

### Styling

The app uses a consistent dark theme with:
- Primary color: #007AFF
- Background: #000000
- Card background: #1a1a1a
- Text: #ffffff

## Building for Production

### Android TV
```bash
expo build:android
```

### tvOS
```bash
expo build:ios
```

### Web
```bash
expo build:web
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test on all platforms
5. Submit a pull request

## License

MIT License - see LICENSE file for details
