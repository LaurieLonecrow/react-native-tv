import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Platform,
  Pressable,
  Image,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
// import { BlurView } from 'expo-blur'; // Not compatible with web
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

// Mock data for content
const featuredContent = {
  title: 'Stranger Things',
  description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl.',
  image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=800&h=450&fit=crop',
  rating: 'TV-14',
  year: '2022',
  duration: '4 Seasons',
};

const contentSections = [
  {
    title: 'Trending Now',
    items: [
      { id: '1', title: 'The Crown', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022' },
      { id: '2', title: 'Ozark', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022' },
      { id: '3', title: 'The Witcher', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021' },
      { id: '4', title: 'Bridgerton', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022' },
      { id: '5', title: 'Money Heist', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021' },
    ]
  },
  {
    title: 'New Releases',
    items: [
      { id: '6', title: 'Wednesday', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022' },
      { id: '7', title: 'House of the Dragon', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022' },
      { id: '8', title: 'The Sandman', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022' },
      { id: '9', title: 'Dahmer', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022' },
      { id: '10', title: 'The Bear', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022' },
    ]
  },
  {
    title: 'Continue Watching',
    items: [
      { id: '11', title: 'Breaking Bad', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2008', progress: 0.3 },
      { id: '12', title: 'Better Call Saul', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2015', progress: 0.7 },
      { id: '13', title: 'The Office', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2005', progress: 0.9 },
    ]
  },
];

export default function HomeScreen() {
  const scrollViewRef = useRef<ScrollView>(null);

  const renderContentItem = (item: any, index: number) => (
    <Pressable
      key={item.id}
      style={styles.contentItem}
      android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
    >
      <View style={styles.contentItemContainer}>
        <Image source={{ uri: item.image }} style={styles.contentImage} />
        {item.progress && (
          <View style={styles.progressContainer}>
            <View style={[styles.progressBar, { width: `${item.progress * 100}%` }]} />
          </View>
        )}
        <View style={styles.contentOverlay}>
          <Text style={styles.contentTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.contentYear}>{item.year}</Text>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      {/* Hero Header */}
      <View style={styles.heroContainer}>
        <Image
          source={{ uri: featuredContent.image }}
          style={styles.heroImage}
          resizeMode="cover"
        />
        <LinearGradient
          colors={['transparent', 'rgba(0,0,0,0.3)', 'rgba(0,0,0,0.8)']}
          style={styles.heroGradient}
        />
        
        <View style={styles.heroContent}>
          <View style={styles.heroInfo}>
            <Text style={styles.heroTitle}>{featuredContent.title}</Text>
            <View style={styles.heroMeta}>
              <Text style={styles.heroMetaText}>{featuredContent.year}</Text>
              <Text style={styles.heroMetaText}>•</Text>
              <Text style={styles.heroMetaText}>{featuredContent.rating}</Text>
              <Text style={styles.heroMetaText}>•</Text>
              <Text style={styles.heroMetaText}>{featuredContent.duration}</Text>
            </View>
            <Text style={styles.heroDescription} numberOfLines={3}>
              {featuredContent.description}
            </Text>
            <View style={styles.heroActions}>
              <Pressable style={styles.playButton}>
                <Ionicons name="play" size={20} color="#000" />
                <Text style={styles.playButtonText}>Play</Text>
              </Pressable>
              <Pressable style={styles.secondaryButton}>
                <Ionicons name="add" size={20} color="#fff" />
                <Text style={styles.secondaryButtonText}>My List</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>

      {/* Content Grid */}
      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {contentSections.map((section, sectionIndex) => (
          <View key={section.title} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {section.items.map((item, itemIndex) => renderContentItem(item, itemIndex))}
            </ScrollView>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  heroContainer: {
    height: height * 0.6,
    position: 'relative',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  heroContent: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 20,
  },
  heroInfo: {
    maxWidth: width * 0.6,
  },
  heroTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 12,
  },
  heroMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  heroMetaText: {
    fontSize: 16,
    color: '#ccc',
    marginRight: 8,
  },
  heroDescription: {
    fontSize: 18,
    color: '#fff',
    lineHeight: 24,
    marginBottom: 24,
  },
  heroActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
    marginRight: 16,
  },
  playButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginLeft: 8,
  },
  secondaryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 6,
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginLeft: 8,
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
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  horizontalScroll: {
    paddingHorizontal: 20,
  },
  contentItem: {
    marginRight: 16,
    width: 200,
  },
  contentItemContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
  },
  contentImage: {
    width: 200,
    height: 300,
    borderRadius: 8,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#007AFF',
  },
  contentOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  contentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  contentYear: {
    fontSize: 14,
    color: '#ccc',
  },
});
