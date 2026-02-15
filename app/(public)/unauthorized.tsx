import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import RouterManager from '../router/RouterManager';

export default function UnauthorizedScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>

        <Text style={styles.title}>Access Denied</Text>
        <Text style={styles.message}>
          Invalid username or password. Please try again with correct credentials.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => RouterManager.goToLogin()}
        >
          <Text style={styles.buttonText}>Back to Login</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
    justifyContent: 'center',
    padding: 20,
  },
  card: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  icon: {
    fontSize: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F1F5F9',
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 30,
  },
  button: {
    backgroundColor: '#3B82F6',
    borderRadius: 10,
    paddingVertical: 16,
    paddingHorizontal: 40,
    minWidth: 200,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  hintBox: {
    backgroundColor: '#0F172A',
    borderRadius: 8,
    padding: 12,
    marginTop: 20,
  },
  hintText: {
    color: '#3B82F6',
    fontSize: 14,
  },
});