import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';
import { getRandomAffirmation } from './affirmations';

export default function App() {
  const [affirmation, setAffirmation] = useState(getRandomAffirmation('daily'));

  return (
    <View style={styles.container}>
      <Text style={styles.title}>✨ Feel Good Affirmations</Text>
      <View style={styles.card}>
        <Text style={styles.affirmation}>{affirmation}</Text>
      </View>
      <TouchableOpacity style={styles.button} onPress={() => setAffirmation(getRandomAffirmation('daily'))}>
        <Text style={styles.buttonText}>New Affirmation</Text>
      </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F0FF',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#4C1D95',
    marginBottom: 32,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 28,
    width: '100%',
    minHeight: 160,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#7C3AED',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 5,
    marginBottom: 28,
  },
  affirmation: {
    fontSize: 20,
    lineHeight: 30,
    color: '#1F2937',
    textAlign: 'center',
    fontStyle: 'italic',
  },
  button: {
    backgroundColor: '#7C3AED',
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 50,
    marginBottom: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});