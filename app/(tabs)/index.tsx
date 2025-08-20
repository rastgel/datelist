import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  Platform,
  Image,
} from 'react-native';
import Svg, { Path, Circle, Text as SvgText } from 'react-native-svg';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Sparkles, RotateCw, Settings, Heart, Calendar, MapPin, Gift, Star, Diamond, Trophy, Crown, Gem, Award } from 'lucide-react-native';
import { activities, categories } from '@/data/activities';

const { width, height } = Dimensions.get('window');
const WHEEL_SIZE = Math.min(width * 0.85, 320);
const CENTER_SIZE = 50;
const SEGMENT_COUNT = 8;

// Date kategorileri için çark segmentleri
const wheelCategories = [
  { id: 0, name: 'Romantik', icon: '💕', color: '#DC2626', key: 'romantic' },
  { id: 1, name: 'Macera', icon: '🏔️', color: '#FFFFFF', key: 'adventure' },
  { id: 2, name: 'Yemek', icon: '🍽️', color: '#DC2626', key: 'culinary' },
  { id: 3, name: 'Kültür', icon: '🎭', color: '#FFFFFF', key: 'cultural' },
  { id: 4, name: 'Ev', icon: '🏠', color: '#DC2626', key: 'indoor' },
  { id: 5, name: 'Dışarı', icon: '🌿', color: '#FFFFFF', key: 'outdoor' },
  { id: 6, name: 'Yaratıcı', icon: '🎨', color: '#DC2626', key: 'creative' },
  { id: 7, name: 'Aktif', icon: '⚽', color: '#FFFFFF', key: 'active' }
];

// Tip tanımlamaları
type CategoryKey = keyof typeof categories;
type Activity = typeof activities[0];

export default function HomeScreen() {
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<typeof wheelCategories[0] | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<CategoryKey[]>(Object.keys(categories) as CategoryKey[]);
  const spinValue = useRef(new Animated.Value(0)).current;
  const scaleValue = useRef(new Animated.Value(1)).current;

  // Debug için console.log ekle
  console.log('Categories keys:', Object.keys(categories));
  console.log('Selected categories:', selectedCategories);
  console.log('Total activities:', activities.length);

  // Demo profil verileri - ilerde Supabase'den gelecek
  const coupleProfile = {
    names: 'Ahmet & Ayşe',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face',
    relationshipDuration: '2 yıl 3 ay',
    location: 'İstanbul, Türkiye',
    totalDates: 47,
    lastDate: '3 gün önce',
    anniversary: '15 Mart',
    status: '💕 Aşık'
  };

  const getFilteredActivities = () => {
    console.log('Getting filtered activities...');
    console.log('Selected categories:', selectedCategories);
    console.log('Sample activity category:', activities[0]?.category);
    
    const filtered = activities.filter(activity => 
      selectedCategories.includes(activity.category as CategoryKey)
    );
    
    console.log('Filtered result:', filtered.length);
    return filtered;
  };

  const spinWheel = () => {
    if (isSpinning) return;

    console.log('💕 Çark çevriliyor, date önerisi geliyor...');
    setIsSpinning(true);
    setSelectedActivity(null);
    setSelectedCategory(null);
    setShowResult(false);

    // Random rotation between 1800-3600 degrees (5-10 full rotations)
    const randomRotation = 1800 + Math.random() * 1800;
    
    // Scale animation for button press feedback
    Animated.sequence([
      Animated.timing(scaleValue, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();

    // Wheel spin animation
    Animated.timing(spinValue, {
      toValue: randomRotation,
      duration: 3000, // 3 seconds
      useNativeDriver: true,
    }).start(() => {
      console.log('💕 Çark durdu!');
      
      // Çark durduktan sonra kategori ve aktivite seç
      setTimeout(() => {
        // Kategori hesaplama (çarkın gösterdiği segment)
        const normalizedRotation = (360 - (randomRotation % 360)) % 360;
        const categoryIndex = Math.floor(normalizedRotation / 45);
        const selectedWheelCategory = wheelCategories[categoryIndex];
        
        // Seçilen kategoriden rastgele aktivite seç
        const categoryActivities = activities.filter(activity => 
          activity.category === selectedWheelCategory.key
        );
        
        const randomActivity = categoryActivities.length > 0 
          ? categoryActivities[Math.floor(Math.random() * categoryActivities.length)]
          : activities[Math.floor(Math.random() * activities.length)]; // Fallback
        
        console.log('💕 Seçilen kategori:', selectedWheelCategory.name);
        console.log('💕 Seçilen date önerisi:', randomActivity.title);
        
        // State'leri güncelle
        setSelectedCategory(selectedWheelCategory);
        setSelectedActivity(randomActivity);
        setShowResult(true);
        setIsSpinning(false);
        
      }, 500); // 500ms bekle, çark tamamen dursun
    });
  };

  const resetWheel = () => {
    spinValue.setValue(0);
    setSelectedActivity(null);
  };

  const spin = spinValue.interpolate({
    inputRange: [0, 360],
    outputRange: ['0deg', '360deg'],
  });

  // SVG ile düzgün çark segmentleri oluştur
  const renderWheelSegments = () => {
    const radius = WHEEL_SIZE / 2 - 8; // 8px border için boşluk
    const centerX = WHEEL_SIZE / 2;
    const centerY = WHEEL_SIZE / 2;
    const segmentAngle = 360 / SEGMENT_COUNT; // 45 derece
    
    return (
      <Svg width={WHEEL_SIZE} height={WHEEL_SIZE} style={{ position: 'absolute' }}>
        {wheelCategories.map((category, index) => {
          const startAngle = segmentAngle * index - 90; // -90 ile üstten başlat
          const endAngle = startAngle + segmentAngle;
          
          // Segment rengini belirle
          const isRed = index % 2 === 0;
          const segmentColor = isRed ? '#DC2626' : '#FFFFFF';
          
          // SVG path hesaplama
          const startAngleRad = (startAngle * Math.PI) / 180;
          const endAngleRad = (endAngle * Math.PI) / 180;
          
          const x1 = centerX + radius * Math.cos(startAngleRad);
          const y1 = centerY + radius * Math.sin(startAngleRad);
          const x2 = centerX + radius * Math.cos(endAngleRad);
          const y2 = centerY + radius * Math.sin(endAngleRad);
          
          const largeArcFlag = segmentAngle > 180 ? 1 : 0;
          
          const pathData = [
            'M', centerX, centerY,
            'L', x1, y1,
            'A', radius, radius, 0, largeArcFlag, 1, x2, y2,
            'Z'
          ].join(' ');
          
          return (
            <Path
              key={category.id}
              d={pathData}
              fill={segmentColor}
              stroke="#991B1B"
              strokeWidth="2"
            />
          );
        })}
      </Svg>
    );
  };

  // İkonları ve metinleri ayrı olarak render et
  const renderWheelContent = () => {
    const segmentAngle = 360 / SEGMENT_COUNT;
    
    return wheelCategories.map((category, index) => {
      const middleAngle = segmentAngle * index + segmentAngle / 2;
      const iconRadius = WHEEL_SIZE / 2 - 60;
      const textRadius = WHEEL_SIZE / 2 - 30;
      
      const iconAngleRad = (middleAngle - 90) * (Math.PI / 180);
      const iconX = Math.cos(iconAngleRad) * iconRadius;
      const iconY = Math.sin(iconAngleRad) * iconRadius;
      const textX = Math.cos(iconAngleRad) * textRadius;
      const textY = Math.sin(iconAngleRad) * textRadius;
      
      const isRed = index % 2 === 0;
      
      return (
        <View key={`content-${category.id}`}>
          {/* İkon */}
          <View
            style={[
              styles.wheelIcon,
              {
                transform: [
                  { translateX: iconX },
                  { translateY: iconY },
                ],
              },
            ]}
          >
            <Text style={[styles.wheelIconText, { fontSize: 28 }]}>
              {category.icon}
            </Text>
          </View>
          
          {/* Kategori İsmi */}
          <View
            style={[
              styles.wheelText,
              {
                transform: [
                  { translateX: textX },
                  { translateY: textY },
                ],
              },
            ]}
          >
            <Text style={[
              styles.wheelTextContent, 
              { color: isRed ? '#FFFFFF' : '#DC2626' }
            ]}>
              {category.name}
            </Text>
          </View>
        </View>
      );
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAF9" />
      
      {/* Compact Profile Header */}
      <View style={styles.compactProfileHeader}>
        <LinearGradient
          colors={['#FF7B7B', '#FFB5B5']}
          style={styles.compactProfileGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <BlurView intensity={20} tint="light" style={styles.compactProfileBlur}>
            <View style={styles.compactProfileContent}>
              <View style={styles.compactProfileLeft}>
                <Image 
                  source={{ uri: coupleProfile.avatar }} 
                  style={styles.compactAvatar}
                />
                <View style={styles.compactProfileInfo}>
                  <Text style={styles.compactNames}>{coupleProfile.names}</Text>
                  <Text style={styles.compactStatus}>{coupleProfile.status}</Text>
                </View>
              </View>
              <View style={styles.compactStats}>
                <Text style={styles.compactStatNumber}>{coupleProfile.totalDates}</Text>
                <Text style={styles.compactStatLabel}>Buluşma</Text>
              </View>
              <TouchableOpacity style={styles.compactSettingsButton}>
                <Settings size={20} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </BlurView>
        </LinearGradient>
      </View>

      {/* Welcome Message */}
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeTitle}>Bugün hangi date yapalım? 💕</Text>
        <Text style={styles.welcomeSubtitle}>Çarkı çevir, perfect date önerisi bul!</Text>
      </View>

      {/* 💕 Date Çarkı */}
      <View style={styles.wheelContainer}>
        <Text style={styles.wheelMainTitle}>💕 Date Çarkı</Text>
        
        <View style={styles.wheelMain}>
          {/* Çark Göstergesi (Pointer) */}
          <View style={styles.wheelPointer}>
            <View style={styles.pointerBody}>
              <View style={styles.pointerDot} />
            </View>
          </View>
          
          {/* Ana Çark */}
          <View style={styles.wheelBase}>
            {/* Çark Çerçevesi */}
            <View style={styles.wheelFrame} />
            
            {/* Dönen Çark İçeriği */}
            <Animated.View
              style={[
                styles.wheel,
                { transform: [{ rotate: spin }] },
              ]}
            >
              {/* SVG Segmentler */}
              {renderWheelSegments()}
              
              {/* İkon ve Metinler */}
              {renderWheelContent()}
            </Animated.View>
            
            {/* Merkez Daire */}
            <View style={styles.centerCircle}>
              <View style={styles.centerInner} />
            </View>
          </View>
        </View>
        
        {/* Çevir Butonu */}
        <TouchableOpacity
          style={[
            styles.spinButtonNew,
            isSpinning && styles.spinButtonDisabled
          ]}
          onPress={spinWheel}
          disabled={isSpinning}
          activeOpacity={0.8}
        >
          <Text style={styles.spinButtonText}>
            {isSpinning ? '💕 Date önerisi geliyor...' : '💕 Date Önerisi Al!'}
          </Text>
        </TouchableOpacity>
      </View>



      {/* Date Önerisi Sonucu */}
      {showResult && selectedCategory && selectedActivity && (
        <View style={styles.resultContainer}>
          <View style={styles.resultCard}>
            <Text style={styles.resultTitle}>💕 Perfect Date Öneriniz!</Text>
            
            {/* Seçilen Kategori */}
            <View style={styles.categorySection}>
              <Text style={[styles.categoryIcon, { fontSize: 48 }]}>
                {selectedCategory.icon}
              </Text>
              <Text style={styles.categoryText}>{selectedCategory.name} Kategorisi</Text>
            </View>
            
            {/* Date Önerisi */}
            <View style={styles.activitySection}>
              <Text style={styles.activityName}>{selectedActivity.title}</Text>
              <Text style={styles.activityDescription}>{selectedActivity.description}</Text>
              
              <View style={styles.activityTags}>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>⏰ {selectedActivity.duration}</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>💰 {selectedActivity.budget}</Text>
                </View>
                <View style={styles.tag}>
                  <Text style={styles.tagText}>💪 {selectedActivity.difficulty}</Text>
                </View>
              </View>
              
              <Text style={styles.dateCallToAction}>
                Harika bir date geçirmeniz dileğiyle! 💕
              </Text>
            </View>
          </View>
        </View>
      )}

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <TouchableOpacity style={styles.actionButton} onPress={resetWheel}>
          <Text style={styles.actionButtonText}>🔄 Tekrar Çevir</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.actionButton}
          onPress={() => {
            const randomActivity = activities[Math.floor(Math.random() * activities.length)];
            setSelectedActivity(randomActivity);
          }}
        >
          <Text style={styles.actionButtonText}>🎲 Rastgele Seç</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAF9',
    paddingHorizontal: 20,
  },
  compactProfileHeader: {
    marginTop: Platform.OS === 'ios' ? 20 : 30,
    marginBottom: 20,
  },
  compactProfileGradient: {
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
  },
  compactProfileBlur: {
    padding: 20,
  },
  compactProfileContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  compactProfileLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  compactAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  compactProfileInfo: {
    marginLeft: 15,
  },
  compactNames: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  compactStatus: {
    fontSize: 12,
    color: '#FFFFFF',
  },
  compactStats: {
    alignItems: 'center',
  },
  compactStatNumber: {
    fontSize: 18,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  compactStatLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.8,
  },
  compactSettingsButton: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  welcomeTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2D3748',
    marginBottom: 8,
    textAlign: 'center',
  },
  welcomeSubtitle: {
    fontSize: 16,
    color: '#718096',
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  wheelContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    position: 'relative',
  },
  wheelMainTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2D3748',
    marginBottom: 20,
    textAlign: 'center',
  },
  wheelMain: {
    position: 'relative',
    marginBottom: 20,
  },
  wheelBase: {
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  wheelFrame: {
    position: 'absolute',
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    borderRadius: WHEEL_SIZE / 2,
    borderWidth: 8,
    borderColor: '#DC2626',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 16,
  },
  wheel: {
    width: WHEEL_SIZE,
    height: WHEEL_SIZE,
    position: 'absolute',
    borderRadius: WHEEL_SIZE / 2,
    overflow: 'hidden',
  },

  wheelIcon: {
    position: 'absolute',
    top: WHEEL_SIZE / 2,
    left: WHEEL_SIZE / 2,
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -16,
    marginTop: -16,
  },
  wheelIconText: {
    textAlign: 'center',
  },
  wheelText: {
    position: 'absolute',
    top: WHEEL_SIZE / 2,
    left: WHEEL_SIZE / 2,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -30,
    marginTop: -8,
    width: 60,
  },
  wheelTextContent: {
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
  },
  wheelPointer: {
    position: 'absolute',
    top: -16,
    left: WHEEL_SIZE / 2 - 12,
    zIndex: 10,
  },
  pointerBody: {
    width: 24,
    height: 32,
    backgroundColor: '#DC2626',
    borderRadius: 12,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#991B1B',
  },
  pointerDot: {
    width: 8,
    height: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    marginTop: 4,
  },
  centerCircle: {
    position: 'absolute',
    width: CENTER_SIZE,
    height: CENTER_SIZE,
    borderRadius: CENTER_SIZE / 2,
    backgroundColor: '#FFFFFF',
    borderWidth: 4,
    borderColor: '#DC2626',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
  },
  centerInner: {
    width: CENTER_SIZE - 20,
    height: CENTER_SIZE - 20,
    borderRadius: (CENTER_SIZE - 20) / 2,
    backgroundColor: '#DC2626',
  },
  segmentContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentEmoji: {
    fontSize: 24,
    marginBottom: 6,
  },
  segmentText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  spinButtonNew: {
    backgroundColor: '#DC2626',
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 30,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    transform: [{ scale: 1 }],
  },
  spinButtonDisabled: {
    backgroundColor: '#9CA3AF',
    transform: [{ scale: 0.95 }],
  },
  spinButtonText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  resultContainer: {
    marginTop: 20,
    marginBottom: 24,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 24,
    elevation: 12,
    borderWidth: 4,
    borderColor: '#FEE2E2',
  },
  resultTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: '#2D3748',
    textAlign: 'center',
    marginBottom: 20,
  },
  categorySection: {
    alignItems: 'center',
    marginBottom: 20,
    paddingBottom: 20,
    borderBottomWidth: 2,
    borderBottomColor: '#FEE2E2',
  },
  categoryIcon: {
    marginBottom: 8,
    textAlign: 'center',
  },
  categoryText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#DC2626',
    marginBottom: 4,
    textAlign: 'center',
  },
  activitySection: {
    alignItems: 'center',
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 8,
  },
  activityName: {
    fontSize: 20,
    fontWeight: '800',
    color: '#DC2626',
    textAlign: 'center',
    marginBottom: 8,
  },
  activityDescription: {
    fontSize: 16,
    color: '#718096',
    lineHeight: 24,
    marginBottom: 16,
    textAlign: 'center',
  },
  activityTags: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 8,
    marginBottom: 16,
  },
  dateCallToAction: {
    fontSize: 16,
    fontWeight: '600',
    color: '#DC2626',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  resultTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  tag: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#DC2626',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 80,
  },
  actionButton: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  actionButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D3748',
  },
});