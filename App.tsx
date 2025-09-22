import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable, Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// Import screens
import HomeScreen from './src/screens/HomeScreen';

// Import components
import CustomDrawerContent from './src/components/CustomDrawerContent';

const drawerItems = [
  { label: 'Home', icon: '🏠', route: 'Home' },
  { label: 'Movies', icon: '🎬', route: 'Movies' },
  { label: 'TV Shows', icon: '📺', route: 'TVShows' },
  { label: 'Settings', icon: '⚙️', route: 'Settings' },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('Home');
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navigateToScreen = (screen: string) => {
    setCurrentScreen(screen);
    setDrawerOpen(false);
  };

  const renderCurrentScreen = () => {
    switch (currentScreen) {
      case 'Home':
        return <HomeScreen />;
      case 'Movies':
        return (
          <View style={styles.screenContainer}>
            <Text style={styles.screenTitle}>Movies</Text>
            <Text style={styles.screenSubtitle}>Coming soon...</Text>
          </View>
        );
      case 'TVShows':
        return (
          <View style={styles.screenContainer}>
            <Text style={styles.screenTitle}>TV Shows</Text>
            <Text style={styles.screenSubtitle}>Coming soon...</Text>
          </View>
        );
      case 'Settings':
        return (
          <View style={styles.screenContainer}>
            <Text style={styles.screenTitle}>Settings</Text>
            <Text style={styles.screenSubtitle}>Coming soon...</Text>
          </View>
        );
      default:
        return <HomeScreen />;
    }
  };

  return (
    <View style={styles.container}>
      {/* Drawer */}
      <View style={[styles.drawer, drawerOpen && styles.drawerOpen]}>
        <CustomDrawerContent
          navigation={{ navigate: navigateToScreen }}
          state={{ routeNames: drawerItems.map(item => item.route), index: drawerItems.findIndex(item => item.route === currentScreen) }}
        />
      </View>

      {/* Main Content */}
      <View style={[styles.mainContent, drawerOpen && styles.mainContentShifted]}>
        {/* Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.menuButton}
            onPress={() => setDrawerOpen(!drawerOpen)}
          >
            <Text style={styles.menuButtonText}>☰</Text>
          </Pressable>
          <Text style={styles.headerTitle}>
            {drawerItems.find(item => item.route === currentScreen)?.label || 'TV App'}
          </Text>
        </View>

        {/* Screen Content */}
        {renderCurrentScreen()}
      </View>

      {/* Overlay */}
      {drawerOpen && (
        <Pressable
          style={styles.overlay}
          onPress={() => setDrawerOpen(false)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    flexDirection: 'row',
  },
  drawer: {
    position: 'absolute',
    left: -280,
    top: 0,
    bottom: 0,
    width: 280,
    backgroundColor: '#1a1a1a',
    zIndex: 1000,
    transition: 'left 0.3s ease',
  },
  drawerOpen: {
    left: 0,
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#000',
    transition: 'margin-left 0.3s ease',
  },
  mainContentShifted: {
    marginLeft: 0, // Keep content full width for web
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  menuButton: {
    padding: 8,
    marginRight: 16,
  },
  menuButtonText: {
    fontSize: 24,
    color: '#fff',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  screenContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  screenTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
  },
  screenSubtitle: {
    fontSize: 18,
    color: '#ccc',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 999,
  },
});