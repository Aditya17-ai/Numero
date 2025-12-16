import { Sidebar } from '@/components/sidebar';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    Animated,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Animation values
  const fadeAnim = useState(new Animated.Value(0))[0];
  const slideAnim = useState(new Animated.Value(30))[0];

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  return (
    <>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <ScrollView 
        style={{ flex: 1, backgroundColor: themeColors.background }}
        showsVerticalScrollIndicator={false}>
        <Animated.View 
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}>
          <ThemedView style={styles.container}>
            {/* Header Section with Menu Button */}
            <View style={styles.topBar}>
              <TouchableOpacity 
                style={[styles.menuButton, { borderColor: themeColors.tint }]}
                onPress={() => setSidebarOpen(true)}>
                <View style={styles.hamburgerLine} />
                <View style={styles.hamburgerLine} />
                <View style={styles.hamburgerLine} />
              </TouchableOpacity>
              <ThemedText type="defaultSemiBold" style={styles.topBarText}>
                Numerology App
              </ThemedText>
              <View style={{ width: 40 }} />
            </View>

            {/* Header Section */}
            <View style={styles.headerSection}>
            <ThemedText type="title" style={styles.mainTitle}>
              Welcome to Numerology
            </ThemedText>
            <ThemedText style={styles.subtitle}>
              Discover your destiny through the ancient wisdom of numbers
            </ThemedText>
          </View>

          {/* Hero Section */}
          <View style={[styles.card, styles.heroCard, { 
            backgroundColor: `${themeColors.tint}15`,
            borderWidth: 1,
            borderColor: `${themeColors.tint}30`,
            shadowColor: themeColors.tint,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            elevation: 5,
          }]}>
            <ThemedText type="defaultSemiBold" style={styles.heroTitle}>
              What is Numerology?
            </ThemedText>
            <ThemedText style={styles.heroText}>
              Numerology is an ancient belief system that numbers have mystical significance and can reveal insights about your personality, life path, and destiny.
            </ThemedText>
          </View>

          {/* Features Section */}
          <View style={styles.featuresSection}>
            <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
              What You&apos;ll Discover:
            </ThemedText>

            <FeatureCard
              number="1"
              title="Life Path Number"
              description="Your core life purpose and destiny"
              themeColors={themeColors}
            />

            <FeatureCard
              number="2"
              title="Expression Number"
              description="Your natural talents and abilities"
              themeColors={themeColors}
            />

            <FeatureCard
              number="3"
              title="Soul Urge Number"
              description="Your inner desires and motivations"
              themeColors={themeColors}
            />

            <FeatureCard
              number="4"
              title="Daily Horoscope"
              description="Personalized insights for today"
              themeColors={themeColors}
            />
          </View>

          {/* How It Works */}
          <View style={[styles.card, { 
            borderLeftColor: themeColors.tint, 
            borderLeftWidth: 4,
            backgroundColor: colorScheme === 'dark' 
              ? 'rgba(255, 255, 255, 0.05)' 
              : 'rgba(0, 0, 0, 0.02)',
          }]}>
            <ThemedText type="defaultSemiBold" style={styles.cardTitle}>
              How It Works:
            </ThemedText>
            <StepText step="1" text="Enter your full name and birth date" />
            <StepText step="2" text="We calculate your personal numbers" />
            <StepText step="3" text="Get detailed insights about your personality" />
            <StepText step="4" text="Discover your destiny and life path" />
          </View>

          {/* CTA Button */}
          <TouchableOpacity
            style={[styles.button, { 
              backgroundColor: themeColors.tint,
              shadowColor: themeColors.tint,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 8,
              elevation: 8,
            }]}
            onPress={() => router.push('/(tabs)/numerology')}
            activeOpacity={0.8}>
            <ThemedText style={[styles.buttonText, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>
              Get Your Numerology Report
            </ThemedText>
          </TouchableOpacity>

          {/* Info Footer */}
          <View style={[styles.footer, {
            backgroundColor: colorScheme === 'dark'
              ? 'rgba(255, 215, 0, 0.08)'
              : 'rgba(255, 215, 0, 0.12)',
            borderWidth: 1,
            borderColor: colorScheme === 'dark'
              ? 'rgba(255, 215, 0, 0.2)'
              : 'rgba(255, 215, 0, 0.3)',
          }]}>
            <ThemedText style={styles.footerText}>
              Tip: For accurate results, please provide your correct birth date in MM/DD/YYYY format.
            </ThemedText>
          </View>
        </ThemedView>
      </Animated.View>
    </ScrollView>
    </>
  );
}

function FeatureCard({
  number,
  title,
  description,
  themeColors,
}: {
  number: string;
  title: string;
  description: string;
  themeColors: any;
}) {
  const [scaleAnim] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.98,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View
      style={[
        styles.featureCardContainer,
        { transform: [{ scale: scaleAnim }] },
      ]}>
      <TouchableOpacity 
        style={styles.featureCard}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.7}>
        <View style={[styles.numberBadge, { backgroundColor: themeColors.tint }]}>
          <ThemedText style={styles.numberText}>{number}</ThemedText>
        </View>
        <View style={styles.featureContent}>
          <ThemedText type="defaultSemiBold" style={styles.featureTitle}>
            {title}
          </ThemedText>
          <ThemedText style={styles.featureDescription}>{description}</ThemedText>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function StepText({ step, text }: { step: string; text: string }) {
  return (
    <View style={styles.stepRow}>
      <ThemedText style={styles.stepNumber}>{step}.</ThemedText>
      <ThemedText style={styles.stepText}>{text}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 24,
    paddingVertical: 12,
  },
  menuButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
  },
  hamburgerLine: {
    width: 20,
    height: 2,
    backgroundColor: '#333',
    marginVertical: 4,
    borderRadius: 1,
  },
  topBarText: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerSection: {
    alignItems: 'center',
    marginBottom: 30,
  },
  mainTitle: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 12,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    opacity: 0.7,
    lineHeight: 22,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },
  heroCard: {
    marginBottom: 24,
    paddingVertical: 24,
  },
  heroTitle: {
    fontSize: 18,
    marginBottom: 10,
  },
  heroText: {
    fontSize: 14,
    lineHeight: 20,
    opacity: 0.8,
  },
  featuresSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    marginBottom: 16,
  },
  featureCardContainer: {
    marginBottom: 12,
  },
  featureCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.08)',
  },
  numberBadge: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  numberText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  featureContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 15,
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 13,
    opacity: 0.7,
    lineHeight: 18,
  },
  cardTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  stepRow: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  stepNumber: {
    fontWeight: '600',
    marginRight: 10,
    minWidth: 20,
  },
  stepText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 18,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 20,
    marginBottom: 30,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 30,
  },
  footerText: {
    fontSize: 12,
    lineHeight: 18,
    opacity: 0.8,
  },
});
