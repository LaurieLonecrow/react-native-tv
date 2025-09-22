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

// Mock movie data
const movieCategories = [
  {
    title: 'Action Movies',
    items: [
      { id: '1', title: 'Top Gun: Maverick', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022', rating: 'PG-13' },
      { id: '2', title: 'The Batman', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2022', rating: 'PG-13' },
      { id: '3', title: 'Black Widow', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021', rating: 'PG-13' },
      { id: '4', title: 'Fast & Furious 9', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021', rating: 'PG-13' },
    ]
  },
  {
    title: 'Comedy Movies',
    items: [
      { id: '5', title: 'Free Guy', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021', rating: 'PG-13' },
      { id: '6', title: 'The Suicide Squad', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021', rating: 'R' },
      { id: '7', title: 'Space Jam 2', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021', rating: 'PG' },
    ]
  },
  {
    title: 'Drama Movies',
    items: [
      { id: '8', title: 'Dune', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021', rating: 'PG-13' },
      { id: '9', title: 'The Power of the Dog', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021', rating: 'R' },
      { id: '10', title: 'Belfast', image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=300&h=450&fit=crop', year: '2021', rating: 'PG-13' },
    ]
  },
];

export default function MoviesScreen() {
  const scrollViewRef = useRef<ScrollView>(null);

  const renderMovieItem = (item: any) => (
    <Pressable
      key={item.id}
      style={styles.movieItem}
      android_ripple={{ color: 'rgba(255,255,255,0.1)' }}
    >
      <View style={styles.movieItemContainer}>
        <Image source={{ uri: item.image }} style={styles.movieImage} />
        <View style={styles.movieOverlay}>
          <View style={styles.movieInfo}>
            <Text style={styles.movieTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <View style={styles.movieMeta}>
              <Text style={styles.movieYear}>{item.year}</Text>
              <Text style={styles.movieRating}>{item.rating}</Text>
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
        <Text style={styles.headerTitle}>Movies</Text>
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
        {movieCategories.map((category, categoryIndex) => (
          <View key={category.title} style={styles.category}>
            <Text style={styles.categoryTitle}>{category.title}</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.horizontalScroll}
            >
              {category.items.map((item) => renderMovieItem(item))}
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
  movieItem: {
    marginRight: 16,
    width: 200,
  },
  movieItemContainer: {
    position: 'relative',
    borderRadius: 8,
    overflow: 'hidden',
  },
  movieImage: {
    width: 200,
    height: 300,
    borderRadius: 8,
  },
  movieOverlay: {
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
  movieInfo: {
    flex: 1,
  },
  movieTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  movieMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  movieYear: {
    fontSize: 14,
    color: '#ccc',
    marginRight: 8,
  },
  movieRating: {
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
