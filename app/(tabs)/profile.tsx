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
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { User, Heart, Settings, Bell, Moon, Globe, CircleHelp as HelpCircle, Share, Star, Award } from 'lucide-react-native';

export default function ProfileScreen() {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(false);

  const userStats = {
    name: 'Aşık Çift',
    joinDate: '2024 Ocak',
    totalActivities: 24,
    favoriteCategory: 'Romantik',
    streak: 7,
    level: 'Keşifçi',
  };

  const menuItems = [
    {
      icon: <Bell size={20} color="#FF7B7B" />,
      title: 'Bildirimler',
      subtitle: 'Günlük hatırlatmalar al',
      rightComponent: (
        <Switch
          value={notificationsEnabled}
          onValueChange={setNotificationsEnabled}
          trackColor={{ false: '#E2E8F0', true: '#FFB5B5' }}
          thumbColor={notificationsEnabled ? '#FF7B7B' : '#CBD5E0'}
        />
      ),
    },
    {
      icon: <Moon size={20} color="#B8A9FF" />,
      title: 'Koyu Tema',
      subtitle: 'Göz dostu karanlık mod',
      rightComponent: (
        <Switch
          value={darkModeEnabled}
          onValueChange={setDarkModeEnabled}
          trackColor={{ false: '#E2E8F0', true: '#D1C9FF' }}
          thumbColor={darkModeEnabled ? '#B8A9FF' : '#CBD5E0'}
        />
      ),
    },
    {
      icon: <Globe size={20} color="#7EDDD3" />,
      title: 'Dil Seçenekleri',
      subtitle: 'Türkçe, İngilizce',
      hasArrow: true,
    },
    {
      icon: <Share size={20} color="#FFCBA4" />,
      title: 'Arkadaşlarını Davet Et',
      subtitle: 'Datelist\'i paylaş',
      hasArrow: true,
    },
    {
      icon: <Star size={20} color="#FFD700" />,
      title: 'Uygulamayı Değerlendir',
      subtitle: 'App Store\'da puan ver',
      hasArrow: true,
    },
    {
      icon: <HelpCircle size={20} color="#718096" />,
      title: 'Yardım ve Destek',
      subtitle: 'SSS ve iletişim',
      hasArrow: true,
    },
  ];

  const renderMenuItem = (item: typeof menuItems[0], index: number) => (
    <TouchableOpacity key={index} style={styles.menuItem}>
      <View style={styles.menuItemLeft}>
        <View style={styles.menuItemIcon}>{item.icon}</View>
        <View style={styles.menuItemInfo}>
          <Text style={styles.menuItemTitle}>{item.title}</Text>
          <Text style={styles.menuItemSubtitle}>{item.subtitle}</Text>
        </View>
      </View>
      {item.rightComponent || (item.hasArrow && <Text style={styles.arrow}>›</Text>)}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAF9" />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Profil</Text>
        <TouchableOpacity style={styles.settingsButton}>
          <Settings size={24} color="#718096" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card */}
        <View style={styles.profileCard}>
          <LinearGradient
            colors={['#FF7B7B', '#FFB5B5']}
            style={styles.profileGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <BlurView intensity={30} tint="light" style={styles.profileBlur}>
              <View style={styles.profileAvatar}>
                <LinearGradient
                  colors={['#FFFFFF', '#F7FAFC']}
                  style={styles.avatarGradient}
                >
                  <User size={40} color="#FF7B7B" />
                </LinearGradient>
              </View>
              
              <Text style={styles.profileName}>{userStats.name}</Text>
              <Text style={styles.profileJoinDate}>{userStats.joinDate}'den beri birlikte</Text>
              
              <View style={styles.profileStats}>
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{userStats.totalActivities}</Text>
                  <Text style={styles.statLabel}>Aktivite</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Text style={styles.statValue}>{userStats.streak}</Text>
                  <Text style={styles.statLabel}>Gün Seri</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                  <Award size={20} color="#FFFFFF" />
                  <Text style={styles.statLabel}>{userStats.level}</Text>
                </View>
              </View>
            </BlurView>
          </LinearGradient>
        </View>

        {/* Achievements Preview */}
        <View style={styles.achievementsPreview}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Son Başarımlar</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllButton}>Tümünü Gör</Text>
            </TouchableOpacity>
          </View>
          
          <View style={styles.achievementsBadges}>
            {['🎯', '💕', '🧭', '🏆'].map((emoji, index) => (
              <View key={index} style={styles.achievementBadge}>
                <LinearGradient
                  colors={['#7EDDD3', '#A8E6CF']}
                  style={styles.badgeGradient}
                >
                  <Text style={styles.badgeEmoji}>{emoji}</Text>
                </LinearGradient>
              </View>
            ))}
          </View>
        </View>

        {/* Settings Menu */}
        <View style={styles.menuContainer}>
          <Text style={styles.sectionTitle}>Ayarlar</Text>
          <View style={styles.menuList}>
            {menuItems.map(renderMenuItem)}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <TouchableOpacity style={styles.footerButton}>
            <Text style={styles.footerButtonText}>Gizlilik Politikası</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.footerButton}>
            <Text style={styles.footerButtonText}>Kullanım Şartları</Text>
          </TouchableOpacity>
          <Text style={styles.versionText}>Datelist v1.0.0</Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: Platform.OS === 'ios' ? 20 : 40,
    marginBottom: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#2D3748',
  },
  settingsButton: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
  },
  profileCard: {
    borderRadius: 24,
    overflow: 'hidden',
    marginBottom: 32,
    shadowColor: '#FF7B7B',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },
  profileGradient: {
    flex: 1,
  },
  profileBlur: {
    padding: 32,
    alignItems: 'center',
  },
  profileAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    overflow: 'hidden',
    marginBottom: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  profileJoinDate: {
    fontSize: 14,
    color: '#FFFFFF',
    opacity: 0.9,
    marginBottom: 24,
  },
  profileStats: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 16,
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: '800',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    opacity: 0.9,
    fontWeight: '600',
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 16,
  },
  achievementsPreview: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D3748',
  },
  seeAllButton: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF7B7B',
  },
  achievementsBadges: {
    flexDirection: 'row',
    gap: 12,
  },
  achievementBadge: {
    width: 60,
    height: 60,
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: '#7EDDD3',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  badgeGradient: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeEmoji: {
    fontSize: 24,
  },
  menuContainer: {
    marginBottom: 32,
  },
  menuList: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F7FAFC',
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  menuItemIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F7FAFC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  menuItemInfo: {
    flex: 1,
  },
  menuItemTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D3748',
    marginBottom: 2,
  },
  menuItemSubtitle: {
    fontSize: 12,
    color: '#718096',
  },
  arrow: {
    fontSize: 20,
    color: '#CBD5E0',
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    paddingTop: 24,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  footerButton: {
    paddingVertical: 8,
  },
  footerButtonText: {
    fontSize: 14,
    color: '#718096',
    textDecorationLine: 'underline',
  },
  versionText: {
    fontSize: 12,
    color: '#A0AEC0',
    marginTop: 16,
  },
});