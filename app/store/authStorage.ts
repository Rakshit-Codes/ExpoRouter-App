// store/authStorage.ts
// Manages user authentication state using AsyncStorage

import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = 'user_logged_in';
const USER_DATA_KEY = 'user_data';

/**
 * Check if user is logged in
 */
export const isUserLoggedIn = async (): Promise<boolean> => {
  try {
    const value = await AsyncStorage.getItem(AUTH_KEY);
    return value === 'true';
  } catch (error) {
    console.error('Error checking auth:', error);
    return false;
  }
};

/**
 * Save login state
 */
export const saveLogin = async (username: string): Promise<void> => {
  try {
    await AsyncStorage.setItem(AUTH_KEY, 'true');
    await AsyncStorage.setItem(USER_DATA_KEY, JSON.stringify({ username }));
  } catch (error) {
    console.error('Error saving login:', error);
    throw error;
  }
};

/**
 * Get user data
 */
export const getUserData = async (): Promise<{ username: string } | null> => {
  try {
    const data = await AsyncStorage.getItem(USER_DATA_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting user data:', error);
    return null;
  }
};

/**
 * Logout user
 */
export const logout = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(AUTH_KEY);
    await AsyncStorage.removeItem(USER_DATA_KEY);
  } catch (error) {
    console.error('Error logging out:', error);
    throw error;
  }
};

/**
 * Clear all data (for testing)
 */
export const clearAllData = async (): Promise<void> => {
  try {
    await AsyncStorage.clear();
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};