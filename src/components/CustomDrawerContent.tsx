import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ScrollView,
} from 'react-native';

interface DrawerItem {
  label: string;
  icon: string;
  route: string;
}

const drawerItems: DrawerItem[] = [
  { label: 'Home', icon: '🏠', route: 'Home' },
  { label: 'Movies', icon: '🎬', route: 'Movies' },
  { label: 'TV Shows', icon: '📺', route: 'TVShows' },
  { label: 'Settings', icon: '⚙️', route: 'Settings' },
];

interface CustomDrawerContentProps {
  navigation: any;
  state: any;
}

export default function CustomDrawerContent({ navigation, state }: CustomDrawerContentProps) {
  const handleItemPress = (route: string) => {
    navigation.navigate(route);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TV App</Text>
        <Text style={styles.headerSubtitle}>Your Entertainment Hub</Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.menuContainer}>
          {drawerItems.map((item, index) => {
            const isFocused = state.routeNames[state.index] === item.route;
            
            return (
              <Pressable
                key={item.route}
                style={[
                  styles.menuItem,
                  isFocused && styles.menuItemFocused,
                ]}
                onPress={() => handleItemPress(item.route)}
              >
                <View style={styles.menuItemContent}>
                  <Text style={styles.menuIcon}>{item.icon}</Text>
                  <Text style={[
                    styles.menuText,
                    isFocused && styles.menuTextFocused,
                  ]}>
                    {item.label}
                  </Text>
                </View>
                {isFocused && <View style={styles.focusIndicator} />}
              </Pressable>
            );
          })}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerText}>Version 1.0.0</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    padding: 20,
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#888',
  },
  scrollView: {
    flex: 1,
  },
  menuContainer: {
    paddingVertical: 20,
  },
  menuItem: {
    marginHorizontal: 16,
    marginVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  menuItemFocused: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  menuIcon: {
    fontSize: 24,
    marginRight: 16,
  },
  menuText: {
    fontSize: 16,
    color: '#888',
    fontWeight: '500',
  },
  menuTextFocused: {
    color: '#fff',
  },
  focusIndicator: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    backgroundColor: '#007AFF',
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  footerText: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});