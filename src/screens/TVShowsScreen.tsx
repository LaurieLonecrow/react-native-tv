import React, { useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
  Pressable,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// Mock TV show data
const tvCategories = [
  {
    title: 'Popular Shows',
    items: [
      { id: '1', title: 'Stranger Things', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2016', seasons: '4 Seasons' },
      { id: '2', title: 'The Crown', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2016', seasons: '5 Seasons' },
      { id: '3', title: 'Ozark', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2017', seasons: '4 Seasons' },
      { id: '4', title: 'The Witcher', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2019', seasons: '2 Seasons' },
    ]
  },
  {
    title: 'New Series',
    items: [
      { id: '5', title: 'Wednesday', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022', seasons: '1 Season' },
      { id: '6', title: 'House of the Dragon', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022', seasons: '1 Season' },
      { id: '7', title: 'The Sandman', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022', seasons: '1 Season' },
      { id: '8', title: 'Dahmer', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022', seasons: '1 Season' },
    ]
  },
  {
    title: 'Comedy Series',
    items: [
      { id: '9', title: 'The Office', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2005', seasons: '9 Seasons' },
      { id: '10', title: 'Friends', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '1994', seasons: '10 Seasons' },
      { id: '11', title: 'Brooklyn Nine-Nine', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2013', seasons: '8 Seasons' },
    ]
  },
];

export default function TVShowsScreen() {
  const scrollViewRef = useRef<ScrollView>(null);

  const renderShowItem = (item: any) => (
    <Pressable
      key={item.id}
      style={styles.showItem}
      android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
    >
      <View style={styles.showItemContainer}>
        <Image source={{ uri: item.image }} style={styles.showImage} />
        <View style={styles.showOverlay}>
          <View style={styles.showInfo}>
            <Text style={styles.showTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <View style={styles.showMeta}>
              <Text style={styles.showYear}>{item.year}</Text>
              <Text style={styles.showSeasons}>{item.seasons}</Text>
            </View>
          </View>
          <Pressable style={styles.playButton}>
            <Ionicons name="play" size={16} color="#fff" />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TV Shows</Text>
        <View style={styles.headerActions}>
          <Pressable style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#fff" />
          </Pressable>
          <Pressable style={styles.filterButton}>
            <Ionicons name="filter" size={24} color="#fff" />
          </Pressable>
        </View>
      </View>

      <ScrollView
        ref={scrollViewRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {tvCategories.map((category, categoryIndex) => (
          <View key={category.title} style={styles.category}>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {category.items.map((item) => renderShowItem(item))}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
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
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchButton: {
    padding: 8,
    marginRight: 12,
  },
  filterButton: {
    padding: 8,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  category: {
    marginBottom: 32,
  },
  categoryTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  horizontalScroll: {
    paddingHorizontal: 20,
  },
  showItem: {
    marginRight: 16,
    width: 200,
  },
  showItemContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
  },
  showImage: {
    width: 200,
    height: 300,
    borderRadius: 8,
  },
  showOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0,0,0,0.8)',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  showInfo: {
    flex: 1,
  },
  showTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  showMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  showYear: {
    fontSize: 14,
    color: '#ccc',
    marginRight: 8,
  },
  showSeasons: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },
  playButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
