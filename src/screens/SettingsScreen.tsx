import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Pressable,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SettingItem {
  id: string;
  title: string;
  subtitle?: string;
  type: 'toggle' | 'navigation' | 'action';
  value?: boolean;
  icon: keyof typeof Ionicons.glyphMap;
}

const settingsData: SettingItem[] = [
  {
    id: 'notifications',
    title: 'Notifications',
    subtitle: 'Push notifications for new content',
    type: 'toggle',
    value: true,
    icon: 'notifications',
  },
  {
    id: 'autoplay',
    title: 'Autoplay',
    subtitle: 'Automatically play next episode',
    type: 'toggle',
    value: false,
    icon: 'play-circle',
  },
  {
    id: 'downloads',
    title: 'Downloads',
    subtitle: 'Manage offline content',
    type: 'navigation',
    icon: 'download',
  },
  {
    id: 'account',
    title: 'Account',
    subtitle: 'Profile and subscription settings',
    type: 'navigation',
    icon: 'person',
  },
  {
    id: 'parental',
    title: 'Parental Controls',
    subtitle: 'Content restrictions and ratings',
    type: 'navigation',
    icon: 'shield-checkmark',
  },
  {
    id: 'privacy',
    title: 'Privacy',
    subtitle: 'Data and privacy settings',
    type: 'navigation',
    icon: 'lock-closed',
  },
  {
    id: 'about',
    title: 'About',
    subtitle: 'App version and information',
    type: 'navigation',
    icon: 'information-circle',
  },
  {
    id: 'logout',
    title: 'Sign Out',
    type: 'action',
    icon: 'log-out',
  },
];

export default function SettingsScreen() {
  const [settings, setSettings] = useState<Record<string, boolean>>({
    notifications: true,
    autoplay: false,
  });

  const handleToggle = (id: string) => {
    setSettings(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleNavigation = (id: string) => {
    Alert.alert('Navigation', `Navigate to ${id} screen`);
  };

  const handleAction = (id: string) => {
    if (id === 'logout') {
      Alert.alert(
        'Sign Out',
        'Are you sure you want to sign out?',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Sign Out', style: 'destructive', onPress: () => {
            // Handle logout
            Alert.alert('Success', 'You have been signed out');
          }},
        ]
      );
    }
  };

  const renderSettingItem = (item: SettingItem) => {
    const handlePress = () => {
      switch (item.type) {
        case 'toggle':
          handleToggle(item.id);
          break;
        case 'navigation':
          handleNavigation(item.id);
          break;
        case 'action':
          handleAction(item.id);
          break;
      }
    };

    return (
      <Pressable
        key={item.id}
        style={styles.settingItem}
        onPress={handlePress}
        android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
      >
        <View style={styles.settingContent}>
          <View style={styles.settingLeft}>
            <View style={styles.iconContainer}>
              <Ionicons name={item.icon} size={24} color="#007AFF" />
            </View>
            <View style={styles.settingText}>
              <Text style={styles.settingTitle}>{item.title}</Text>
              {item.subtitle && (
                <Text style={styles.settingSubtitle}>{item.subtitle}</Text>
              )}
            </View>
          </View>
          <View style={styles.settingRight}>
            {item.type === 'toggle' ? (
              <Switch
                value={settings[item.id] || false}
                onValueChange={() => handleToggle(item.id)}
                trackColor={{ false: '#333', true: '#007AFF' }}
                thumbColor={settings[item.id] ? '#fff' : '#f4f3f4'}
              />
            ) : (
              <Ionicons name="chevron-forward" size={20} color="#666" />
            )}
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          {settingsData.slice(0, 2).map(renderSettingItem)}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account & Privacy</Text>
          {settingsData.slice(2, 6).map(renderSettingItem)}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>About</Text>
          {settingsData.slice(6, 7).map(renderSettingItem)}
        </View>

        <View style={styles.section}>
          {settingsData.slice(7).map(renderSettingItem)}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
    paddingHorizontal: 20,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  settingItem: {
    marginHorizontal: 20,
    marginVertical: 4,
    borderRadius: 8,
    overflow: 'hidden',
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    backgroundColor: '#1a1a1a',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,122,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#fff',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#888',
  },
  settingRight: {
    marginLeft: 16,
  },
});
