// private/home.tsx
// Main home screen with Drawer Navigation and Bottom Tabs
// Only accessible after login

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import RouterManager from '../router/RouterManager';
import { getUserData, logout } from '../store/authStorage';

const Drawer = createDrawerNavigator();
const Tab = createBottomTabNavigator();

// ========== TAB SCREENS ==========

function DashboardScreen() {
  const [username, setUsername] = useState('User');

  useEffect(() => {
    getUserData().then(data => {
      if (data) setUsername(data.username);
    });
  }, []);

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.title}>Dashboard</Text>
        <Text style={styles.subtitle}>Welcome back, {username}!</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Quick Stats</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>24</Text>
              <Text style={styles.statLabel}>Tasks</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>12</Text>
              <Text style={styles.statLabel}>Projects</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statValue}>8</Text>
              <Text style={styles.statLabel}>Messages</Text>
            </View>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recent Activity</Text>
          <Text style={styles.cardText}>• Project Alpha completed</Text>
          <Text style={styles.cardText}>• New task assigned</Text>
          <Text style={styles.cardText}>• Meeting scheduled</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function NotificationsScreen() {
  return (
    <ScrollView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.emoji}>🔔</Text>
        <Text style={styles.title}>Notifications</Text>
        <Text style={styles.subtitle}>Stay updated with latest alerts</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Today</Text>
          <Text style={styles.cardText}>🎉 Welcome to the app!</Text>
          <Text style={styles.cardText}>📧 New message received</Text>
          <Text style={styles.cardText}>✅ Task completed successfully</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Earlier</Text>
          <Text style={styles.cardText}>⚡ System update available</Text>
          <Text style={styles.cardText}>👥 New team member joined</Text>
        </View>
      </View>
    </ScrollView>
  );
}

// ========== DRAWER SCREENS ==========

function SettingsScreen() {
  return (
    <ScrollView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.emoji}>⚙️</Text>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Manage your preferences</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Settings</Text>
          <Text style={styles.cardText}>• Edit Profile</Text>
          <Text style={styles.cardText}>• Change Password</Text>
          <Text style={styles.cardText}>• Privacy Settings</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>App Settings</Text>
          <Text style={styles.cardText}>• Notifications</Text>
          <Text style={styles.cardText}>• Theme</Text>
          <Text style={styles.cardText}>• Language</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function ProfileScreen() {
  const [username, setUsername] = useState('User');

  useEffect(() => {
    getUserData().then(data => {
      if (data) setUsername(data.username);
    });
  }, []);

  return (
    <ScrollView style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.emoji}>👤</Text>
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Your account information</Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>User Details</Text>
          <Text style={styles.cardText}>Username: {username}</Text>
          <Text style={styles.cardText}>Email: {username}@example.com</Text>
          <Text style={styles.cardText}>Role: Administrator</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Stats</Text>
          <Text style={styles.cardText}>Member since: Jan 2025</Text>
          <Text style={styles.cardText}>Total logins: 42</Text>
          <Text style={styles.cardText}>Last login: Today</Text>
        </View>
      </View>
    </ScrollView>
  );
}

function LogoutScreen() {
  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await logout();
            RouterManager.goToLogin();
          },
        },
      ]
    );
  };

  return (
    <View style={styles.screen}>
      <View style={styles.content}>
        <Text style={styles.emoji}>👋</Text>
        <Text style={styles.title}>Logout</Text>
        <Text style={styles.subtitle}>See you soon!</Text>

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>Confirm Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ========== BOTTOM TABS ==========

function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#3B82F6',
        tabBarInactiveTintColor: '#94A3B8',
      }}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{ tabBarLabel: '📊 Dashboard' }}
      />
      <Tab.Screen 
        name="Notifications" 
        component={NotificationsScreen}
        options={{ tabBarLabel: '🔔 Alerts' }}
      />
    </Tab.Navigator>
  );
}

// ========== MAIN DRAWER ==========

export default function HomeScreen() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: styles.header,
        headerTintColor: '#F1F5F9',
        drawerStyle: styles.drawer,
        drawerActiveTintColor: '#3B82F6',
        drawerInactiveTintColor: '#94A3B8',
      }}
    >
      <Drawer.Screen 
        name="Home" 
        component={HomeTabs}
        options={{ title: '🏠 Home' }}
      />
      <Drawer.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{ title: '⚙️ Settings' }}
      />
      <Drawer.Screen 
        name="Profile" 
        component={ProfileScreen}
        options={{ title: '👤 Profile' }}
      />
      <Drawer.Screen 
        name="Logout" 
        component={LogoutScreen}
        options={{ title: '🚪 Logout' }}
      />
    </Drawer.Navigator>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    padding: 20,
  },
  emoji: {
    fontSize: 60,
    textAlign: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F1F5F9',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 16,
    color: '#94A3B8',
    marginBottom: 8,
    lineHeight: 24,
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#0F172A',
    borderRadius: 12,
    padding: 16,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  logoutButton: {
    backgroundColor: '#EF4444',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  logoutButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  header: {
    backgroundColor: '#1E293B',
  },
  drawer: {
    backgroundColor: '#1E293B',
  },
  tabBar: {
    backgroundColor: '#1E293B',
    borderTopColor: '#334155',
  },
});