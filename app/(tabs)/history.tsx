import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  Platform,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Calendar, Trophy, Target, Zap, Star } from 'lucide-react-native';
import { categories } from '@/data/activities';

const { width } = Dimensions.get('window');

export default function HistoryScreen() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  
  // Mock data - gerçek uygulamada state'den gelecek
  const stats = {
    totalActivities: 24,
    thisWeek: 5,
    streak: 7,
    favoriteCategory: 'romantic',
    completionRate: 85,
  };

  const recentActivities = [
    {
      id: 1,
      title: 'Piknik Yapalım',
      category: 'outdoor',
      date: '2025-01-13',
      completed: true,
      rating: 5,
    },
    {
      id: 2,
      title: 'Müze Gezisi',
      category: 'cultural',
      date: '2025-01-12',
      completed: true,
      rating: 4,
    },
    {
      id: 3,
      title: 'Ev Yapımı Pizza',
      category: 'culinary',
      date: '2025-01-11',
      completed: true,
      rating: 5,
    },
    {
      id: 4,
      title: 'Film Akşamı',
      category: 'indoor',
      date: '2025-01-10',
      completed: false,
      rating: 0,
    },
  ];

  const achievements = [
    { id: 1, title: 'İlk Adım', description: 'İlk aktiviteni tamamladın!', icon: '🎯', earned: true },
    { id: 2, title: 'Kaşif', description: '10 farklı aktivite denedin', icon: '🧭', earned: true },
    { id: 3, title: 'Romantik', description: '5 romantik aktivite tamamladın', icon: '💕', earned: true },
    { id: 4, title: 'Süreklilik', description: '7 gün üst üste aktivite yaptın', icon: '🔥', earned: false },
  ];

  const renderStatCard = (icon: React.ReactNode, title: string, value: string, color: string[]) => (
    <View style={styles.statCard}>
      <LinearGradient colors={color} style={styles.statGradient}>
        <BlurView intensity={30} tint="light" style={styles.statBlur}>
          <View style={styles.statIcon}>{icon}</View>
          <Text style={styles.statValue}>{value}</Text>
          <Text style={styles.statTitle}>{title}</Text>
        </BlurView>
      </LinearGradient>
    </View>
  );

  const renderActivityItem = (activity: typeof recentActivities[0]) => (
    <TouchableOpacity key={activity.id} style={styles.activityItem}>
      <View style={styles.activityLeft}>
        <LinearGradient
          colors={categories[activity.category].gradient}
          style={styles.activityIcon}
        >
          <Text style={styles.activityEmoji}>{categories[activity.category].icon}</Text>
        </LinearGradient>
        <View style={styles.activityInfo}>
          <Text style={styles.activityTitle}>{activity.title}</Text>
          <Text style={styles.activityDate}>{activity.date}</Text>
        </View>
      </View>
      
      <View style={styles.activityRight}>
        {activity.completed ? (
          <View style={styles.ratingContainer}>
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                size={16}
                color={star <= activity.rating ? '#FFD700' : '#E2E8F0'}
                fill={star <= activity.rating ? '#FFD700' : 'transparent'}
              />
            ))}
          </View>
        ) : (
          <View style={styles.pendingBadge}>
            <Text style={styles.pendingText}>Bekliyor</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderAchievement = (achievement: typeof achievements[0]) => (
    <TouchableOpacity key={achievement.id} style={styles.achievementItem}>
      <LinearGradient
        colors={achievement.earned ? ['#7EDDD3', '#A8E6CF'] : ['#E2E8F0', '#F7FAFC']}
        style={styles.achievementGradient}
      >
        <BlurView 
          intensity={achievement.earned ? 30 : 10} 
          tint="light" 
          style={styles.achievementBlur}
        >
          <Text style={styles.achievementIcon}>{achievement.icon}</Text>
          <View style={styles.achievementInfo}>
            <Text style={[
              styles.achievementTitle,
              !achievement.earned && styles.achievementTitleDisabled
            ]}>
              {achievement.title}
            </Text>
            <Text style={[
              styles.achievementDescription,
              !achievement.earned && styles.achievementDescriptionDisabled
            ]}>
              {achievement.description}
            </Text>
          </View>
          {achievement.earned && (
            <View style={styles.earnedBadge}>
              <Text style={styles.earnedBadgeText}>✓</Text>
            </View>
          )}
        </BlurView>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAF9" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Geçmiş</Text>
        <Text style={styles.subtitle}>İlerleme durumunu takip et</Text>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Stats Grid */}
        <View style={styles.statsContainer}>
          <Text style={styles.sectionTitle}>İstatistikler</Text>
          <View style={styles.statsGrid}>
            {renderStatCard(
              <Trophy size={24} color="#FFFFFF" />,
              'Toplam',
              stats.totalActivities.toString(),
              ['#FF7B7B', '#FFB5B5']
            )}
            {renderStatCard(
              <Calendar size={24} color="#FFFFFF" />,
              'Bu Hafta',
              stats.thisWeek.toString(),
              ['#7EDDD3', '#A8E6CF']
            )}
            {renderStatCard(
              <Zap size={24} color="#FFFFFF" />,
              'Seri',
              `${stats.streak} gün`,
              ['#B8A9FF', '#D1C9FF']
            )}
            {renderStatCard(
              <Target size={24} color="#FFFFFF" />,
              'Başarı',
              `%${stats.completionRate}`,
              ['#FFCBA4', '#FFE4C4']
            )}
          </View>
        </View>

        {/* Recent Activities */}
        <View style={styles.activitiesContainer}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Son Aktiviteler</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllButton}>Tümünü Gör</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.activitiesList}>
            {recentActivities.map(renderActivityItem)}
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.achievementsContainer}>
          <Text style={styles.sectionTitle}>Başarımlar</Text>
          <View style={styles.achievementsList}>
            {achievements.map(renderAchievement)}
          </View>
        </View>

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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 16,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  seeAllButton: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF7B7B',
  },
  statsContainer: {
    marginBottom: 32,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: (width - 56) / 2,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 8,
  },
  statGradient: {
    flex: 1,
  },
  statBlur: {
    padding: 20,
    alignItems: 'center',
  },
  statIcon: {
    marginBottom: 8,
  },
  statValue: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FFFFFF',
    opacity: 0.9,
  },
  activitiesContainer: {
    marginBottom: 32,
  },
  activitiesList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  activityItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F7FAFC',
  },
  activityLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  activityIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityEmoji: {
    fontSize: 20,
  },
  activityInfo: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 2,
  },
  activityDate: {
    fontSize: 12,
    color: '#718096',
  },
  activityRight: {
    alignItems: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    gap: 2,
  },
  pendingBadge: {
    backgroundColor: '#FFF2A1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  pendingText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#D69E2E',
  },
  achievementsContainer: {
    marginBottom: 32,
  },
  achievementsList: {
    gap: 12,
  },
  achievementItem: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  achievementGradient: {
    flex: 1,
  },
  achievementBlur: {
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  achievementIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  achievementTitleDisabled: {
    color: '#718096',
  },
  achievementDescription: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
  },
  achievementDescriptionDisabled: {
    color: '#A0AEC0',
  },
  earnedBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    width: 24,
    height: 24,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  earnedBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#FFFFFF',
  },
});