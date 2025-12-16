import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { generateNumerologyReport } from '@/utils/numerology';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  Alert,
  Animated,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function NumerologyInputScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [loading, setLoading] = useState(false);
  // Removed unused focus state variables
  
  const themeColors = Colors[colorScheme];
  const fadeAnim = useState(new Animated.Value(0))[0];

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleGetReport = async () => {
    // Validation
    if (!name.trim()) {
      Alert.alert('Error', 'Please enter your full name');
      return;
    }

    if (!birthDate.trim()) {
      Alert.alert('Error', 'Please enter your birth date (MM/DD/YYYY)');
      return;
    }

    // Validate date format
    const dateRegex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/;
    if (!dateRegex.test(birthDate)) {
      Alert.alert('Error', 'Please use MM/DD/YYYY format for birth date');
      return;
    }

    setLoading(true);
    try {
      const report = generateNumerologyReport(name, birthDate);
      // Navigate to report screen with report data
      router.push({
        pathname: '/(tabs)/numerology-report',
        params: { reportData: JSON.stringify(report) },
      });
    } catch (error) {
      Alert.alert('Error', error instanceof Error ? error.message : 'Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={{ flex: 1, backgroundColor: themeColors.background }}>
      <ThemedView style={styles.container}>
        <View style={styles.headerContainer}>
          <ThemedText type="title" style={styles.title}>
            Numerology Report
          </ThemedText>
          <ThemedText style={styles.subtitle}>
            Discover your destiny through the ancient wisdom of numbers
          </ThemedText>
        </View>

        <View style={styles.formContainer}>
          <ThemedText type="subtitle" style={styles.label}>
            Full Name
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                borderColor: themeColors.tint,
                color: themeColors.text,
                backgroundColor:
                  colorScheme === 'dark'
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'rgba(0, 0, 0, 0.05)',
              },
            ]}
            placeholder="Enter your full name"
            placeholderTextColor={themeColors.tabIconDefault}
            value={name}
            onChangeText={setName}
            editable={!loading}
          />

          <ThemedText type="subtitle" style={[styles.label, { marginTop: 20 }]}>
            Birth Date
          </ThemedText>
          <TextInput
            style={[
              styles.input,
              {
                borderColor: themeColors.tint,
                color: themeColors.text,
                backgroundColor:
                  colorScheme === 'dark'
                    ? 'rgba(255, 255, 255, 0.1)'
                    : 'rgba(0, 0, 0, 0.05)',
              },
            ]}
            placeholder="MM/DD/YYYY"
            placeholderTextColor={themeColors.tabIconDefault}
            value={birthDate}
            onChangeText={setBirthDate}
            keyboardType="number-pad"
            editable={!loading}
          />

          <ThemedText style={styles.helperText}>
            Enter your birth date in MM/DD/YYYY format (e.g., 03/15/1990)
          </ThemedText>
        </View>

        <TouchableOpacity
          style={[
            styles.button,
            {
              backgroundColor: themeColors.tint,
              opacity: loading ? 0.6 : 1,
            },
          ]}
          onPress={handleGetReport}
          disabled={loading}>
          <ThemedText
            style={[
              styles.buttonText,
              { color: colorScheme === 'dark' ? '#000' : '#fff' },
            ]}>
            {loading ? 'Generating Report...' : 'Get Your Report'}
          </ThemedText>
        </TouchableOpacity>

        <View style={styles.infoContainer}>
          <ThemedText type="defaultSemiBold" style={styles.infoTitle}>
            What You&apos;ll Learn:
          </ThemedText>
          <InfoPoint text="Life Path Number - Your core life purpose" />
          <InfoPoint text="Expression Number - Your natural talents" />
          <InfoPoint text="Soul Urge Number - Your inner desires" />
          <InfoPoint text="Horoscope Reading - Insights for today" />
        </View>
      </ThemedView>
    </ScrollView>
  );
}

function InfoPoint({ text }: { text: string }) {
  return (
    <View style={styles.infoPoint}>
      <ThemedText style={styles.bullet}>•</ThemedText>
      <ThemedText style={styles.infoText}>{text}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  headerContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    textAlign: 'center',
    opacity: 0.7,
  },
  formContainer: {
    marginVertical: 30,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  input: {
    borderWidth: 2,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  helperText: {
    fontSize: 12,
    marginTop: 8,
    opacity: 0.6,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  infoContainer: {
    marginTop: 40,
    paddingHorizontal: 16,
    paddingVertical: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  infoTitle: {
    fontSize: 14,
    marginBottom: 12,
  },
  infoPoint: {
    flexDirection: 'row',
    marginVertical: 8,
  },
  bullet: {
    marginRight: 10,
    fontSize: 16,
  },
  infoText: {
    flex: 1,
    fontSize: 13,
  },
});
