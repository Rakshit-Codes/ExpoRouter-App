import { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Animated } from 'react-native';
import { isUserLoggedIn } from './store/authStorage';
import RouterManager from '../app/router/RouterManager';
export default function Index() {
  const [fadeAnim] = useState(new Animated.Value(0));

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Check authentication after 2 seconds
    const timer = setTimeout(async () => {
      const isLoggedIn = await isUserLoggedIn();

      if (isLoggedIn) {
        // User is logged in → Go to Home
        RouterManager.goToHome();
      } else {
        // User is NOT logged in → Go to Login
        RouterManager.goToLogin();
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Text style={styles.title}>My App</Text>

        <ActivityIndicator
          size="large"
          color="#3B82F6"
          style={styles.loader}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    alignItems: 'center',
  },
  logo: {
    fontSize: 80,
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
    marginBottom: 40,
  },
  loader: {
    marginTop: 20,
  },
});