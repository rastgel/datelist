import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  TextInput,
  StatusBar,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Search, Filter, Heart, Clock, DollarSign } from 'lucide-react-native';
import { activities, categories } from '@/data/activities';

export default function ActivitiesScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || activity.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleFavorite = (activityId: number) => {
    setFavorites(prev => 
      prev.includes(activityId) 
        ? prev.filter(id => id !== activityId)
        : [...prev, activityId]
    );
  };

  const renderActivity = (activity: typeof activities[0]) => (
    <View key={activity.id} style={styles.activityCard}>
      <LinearGradient
        colors={categories[activity.category].gradient}
        style={styles.cardGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <BlurView intensity={30} tint="light" style={styles.cardBlur}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardEmoji}>{categories[activity.category].icon}</Text>
            <TouchableOpacity 
              style={styles.favoriteButton}
              onPress={() => toggleFavorite(activity.id)}
            >
              <Heart 
                size={20} 
                color={favorites.includes(activity.id) ? '#FF7B7B' : '#FFFFFF'} 
                fill={favorites.includes(activity.id) ? '#FF7B7B' : 'transparent'}
              />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.cardTitle}>{activity.title}</Text>
          <Text style={styles.cardDescription}>{activity.description}</Text>
          
          <View style={styles.cardFooter}>
            <View style={styles.cardTags}>
              <View style={styles.cardTag}>
                <Clock size={12} color="#FFFFFF" />
                <Text style={styles.cardTagText}>{activity.duration}</Text>
              </View>
              <View style={styles.cardTag}>
                <DollarSign size={12} color="#FFFFFF" />
                <Text style={styles.cardTagText}>{activity.budget}</Text>
              </View>
            </View>
          </View>
        </BlurView>
      </LinearGradient>
    </View>
  );

  const renderCategoryFilter = (categoryKey: string, categoryData: any) => (
    <TouchableOpacity
      key={categoryKey}
      style={[
        styles.categoryChip,
        selectedCategory === categoryKey && styles.categoryChipActive
      ]}
      onPress={() => setSelectedCategory(categoryKey)}
    >
      {categoryKey !== 'all' && (
        <LinearGradient
          colors={selectedCategory === categoryKey ? categoryData.gradient : ['#FFFFFF', '#FFFFFF']}
          style={styles.categoryChipGradient}
        >
          <Text style={styles.categoryChipEmoji}>{categoryData.icon}</Text>
          <Text style={[
            styles.categoryChipText,
            selectedCategory === categoryKey && styles.categoryChipTextActive
          ]}>
            {categoryData.name}
          </Text>
        </LinearGradient>
      )}
      
      {categoryKey === 'all' && (
        <LinearGradient
          colors={selectedCategory === 'all' ? ['#FF7B7B', '#FFB5B5'] : ['#FFFFFF', '#FFFFFF']}
          style={styles.categoryChipGradient}
        >
          <Text style={[
            styles.categoryChipText,
            selectedCategory === 'all' && styles.categoryChipTextActive
          ]}>
            Tümü
          </Text>
        </LinearGradient>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAF9" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Aktiviteler</Text>
        <Text style={styles.subtitle}>{filteredActivities.length} aktivite bulundu</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search size={20} color="#718096" />
          <TextInput
            style={styles.searchInput}
            placeholder="Aktivite ara..."
            placeholderTextColor="#718096"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Filter size={20} color="#718096" />
        </TouchableOpacity>
      </View>

      {/* Category Filters */}
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        style={styles.categoryScroll}
        contentContainerStyle={styles.categoryContainer}
      >
        {renderCategoryFilter('all', { name: 'Tümü' })}
        {Object.entries(categories).map(([key, data]) =>
          renderCategoryFilter(key, data)
        )}
      </ScrollView>

      {/* Activities List */}
      <ScrollView 
        style={styles.activitiesList}
        contentContainerStyle={styles.activitiesContainer}
        showsVerticalScrollIndicator={false}
      >
        {filteredActivities.map(renderActivity)}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAF9',
  },
  header: {
    paddingHorizontal: 20,
    marginTop: Platform.OS === 'ios' ? 20 : 40,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2D3748',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#718096',
    fontWeight: '500',
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#2D3748',
  },
  filterButton: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  categoryScroll: {
    maxHeight: 60,
  },
  categoryContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  categoryChip: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  categoryChipActive: {
    shadowColor: '#FF7B7B',
    shadowOpacity: 0.3,
  },
  categoryChipGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 6,
  },
  categoryChipEmoji: {
    fontSize: 16,
  },
  categoryChipText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#718096',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  activitiesList: {
    flex: 1,
    marginTop: 20,
  },
  activitiesContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  activityCard: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  cardGradient: {
    borderRadius: 20,
  },
  cardBlur: {
    padding: 20,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardEmoji: {
    fontSize: 32,
  },
  favoriteButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    padding: 8,
    borderRadius: 12,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  cardDescription: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    lineHeight: 20,
    marginBottom: 16,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardTags: {
    flexDirection: 'row',
    gap: 8,
  },
  cardTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    gap: 4,
  },
  cardTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});