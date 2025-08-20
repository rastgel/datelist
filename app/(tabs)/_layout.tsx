import { Tabs } from 'expo-router';
import { Heart, History, User, Sparkles } from 'lucide-react-native';
import { Platform } from 'react-native';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          shadowColor: '#000000',
          shadowOffset: { width: 0, height: -2 },
          shadowOpacity: 0.08,
          shadowRadius: 16,
          elevation: 16,
          borderRadius: 24,
          marginHorizontal: 16,
          marginBottom: Platform.OS === 'ios' ? 20 : 16,
          position: 'absolute',
          height: Platform.OS === 'ios' ? 88 : 72,
          paddingBottom: Platform.OS === 'ios' ? 20 : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '600',
          marginTop: 4,
        },
        tabBarActiveTintColor: '#FF7B7B',
        tabBarInactiveTintColor: '#718096',
        tabBarItemStyle: {
          borderRadius: 16,
          marginHorizontal: 4,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Keşfet',
          tabBarIcon: ({ size, color, focused }) => (
            <Sparkles 
              size={size} 
              color={focused ? '#FF7B7B' : color}
              fill={focused ? '#FF7B7B' : 'transparent'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="activities"
        options={{
          title: 'Aktiviteler',
          tabBarIcon: ({ size, color, focused }) => (
            <Heart 
              size={size} 
              color={focused ? '#FF7B7B' : color}
              fill={focused ? '#FF7B7B' : 'transparent'}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="history"
        options={{
          title: 'Geçmiş',
          tabBarIcon: ({ size, color, focused }) => (
            <History 
              size={size} 
              color={focused ? '#FF7B7B' : color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profil',
          tabBarIcon: ({ size, color, focused }) => (
            <User 
              size={size} 
              color={focused ? '#FF7B7B' : color}
              fill={focused ? '#FF7B7B' : 'transparent'}
            />
          ),
        }}
      />
    </Tabs>
  );
}