import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState, useEffect } from 'react';
import * as Notifications from 'expo-notifications';
import { getRandomAffirmation } from './affirmations';

const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY;
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

async function generateAIAffirmation() {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'user',
            content: 'Write one short, powerful, original daily affirmation. Make it warm, personal, and uplifting. No quotes, no labels, no intro — just the affirmation itself in 1-2 sentences.',
          },
        ],
        max_tokens: 80,
      }),
    });
    const data = await response.json();
    return data.choices[0].message.content.trim();
  } catch (error) {
    console.log('AI call failed:', error.message);
    return 'LIST: ' + getRandomAffirmation('daily');
  }
}

export default function App() {
  const [affirmation, setAffirmation] = useState(getRandomAffirmation('daily'));

  useEffect(() => {
    requestNotificationPermission();
  }, []);

  async function requestNotificationPermission() {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status === 'granted') {
      scheduleDailyAINotification();
    }
  }

  async function scheduleDailyAINotification() {
    await Notifications.cancelAllScheduledNotificationsAsync();
    const aiAffirmation = await generateAIAffirmation();
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '🌟 Your Daily Affirmation',
        body: aiAffirmation,
      },
      trigger: {
        hour: 9,
        minute: 0,
        repeats: true,
      },
    });
  }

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