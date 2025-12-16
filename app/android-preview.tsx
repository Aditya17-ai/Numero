import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

/**
 * Android App Preview Component
 * Shows how the Numerology app looks on Android devices
 * 
 * This is a demonstration component showing the UI layout
 */
export default function AndroidPreviewScreen() {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: themeColors.background }}
      contentContainerStyle={{ padding: 12 }}>
      <ThemedView style={styles.container}>
        <ThemedText type="title" style={styles.title}>
          📱 Android App Preview
        </ThemedText>

        {/* Screen 1: Input */}
        <View style={styles.screenContainer}>
          <ThemedText type="defaultSemiBold" style={styles.screenTitle}>
            Screen 1: Input Form
          </ThemedText>
          <View
            style={[
              styles.mockScreen,
              { borderColor: themeColors.tint, backgroundColor: themeColors.background },
            ]}>
            <ThemedText style={styles.mockText}>✨ Numerology Report</ThemedText>
            <ThemedText style={[styles.mockSubtext, { marginVertical: 8 }]}>
              Discover your destiny through the ancient wisdom of numbers
            </ThemedText>

            <View style={styles.mockForm}>
              <ThemedText style={styles.mockLabel}>Full Name</ThemedText>
              <View
                style={[
                  styles.mockInput,
                  { borderColor: themeColors.tint },
                ]}>
                <ThemedText style={{ opacity: 0.5 }}>John Michael Smith</ThemedText>
              </View>

              <ThemedText style={[styles.mockLabel, { marginTop: 16 }]}>
                Birth Date
              </ThemedText>
              <View
                style={[
                  styles.mockInput,
                  { borderColor: themeColors.tint },
                ]}>
                <ThemedText style={{ opacity: 0.5 }}>03/15/1990</ThemedText>
              </View>

              <View
                style={[
                  styles.mockButton,
                  { backgroundColor: themeColors.tint, marginTop: 20 },
                ]}>
                <ThemedText style={styles.mockButtonText}>Get Your Report</ThemedText>
              </View>
            </View>

            <View style={styles.mockInfo}>
              <ThemedText style={styles.mockInfoTitle}>What You&apos;ll Learn:</ThemedText>
              <ThemedText style={styles.mockInfoItem}>• Life Path Number</ThemedText>
              <ThemedText style={styles.mockInfoItem}>• Expression Number</ThemedText>
              <ThemedText style={styles.mockInfoItem}>• Soul Urge Number</ThemedText>
              <ThemedText style={styles.mockInfoItem}>• Today&apos;s Horoscope</ThemedText>
            </View>
          </View>
        </View>

        {/* Screen 2: Report */}
        <View style={styles.screenContainer}>
          <ThemedText type="defaultSemiBold" style={styles.screenTitle}>
            Screen 2: Horoscope Report
          </ThemedText>
          <View
            style={[
              styles.mockScreen,
              { borderColor: themeColors.tint, backgroundColor: themeColors.background },
            ]}>
            <View style={styles.mockReportHeader}>
              <ThemedText style={{ fontSize: 18 }}>← Your Report</ThemedText>
            </View>

            <View style={[styles.mockCard, { borderLeftColor: themeColors.tint }]}>
              <ThemedText style={{ fontWeight: '600' }}>John Michael Smith</ThemedText>
              <ThemedText style={{ opacity: 0.6, marginTop: 4, fontSize: 12 }}>
                Born: 03/15/1990
              </ThemedText>
            </View>

            {/* Life Path Card */}
            <View
              style={[
                styles.mockCard,
                {
                  backgroundColor:
                    colorScheme === 'dark'
                      ? 'rgba(255, 100, 100, 0.1)'
                      : 'rgba(255, 100, 100, 0.08)',
                  borderLeftColor: '#FF6464',
                },
              ]}>
              <View style={styles.mockCardHeader}>
                <View>
                  <ThemedText style={{ fontWeight: '600' }}>Life Path Number</ThemedText>
                  <ThemedText style={{ fontSize: 12, opacity: 0.6, marginTop: 2 }}>
                    Your core life purpose
                  </ThemedText>
                </View>
                <View
                  style={[
                    styles.mockNumberCircle,
                    { borderColor: themeColors.tint, backgroundColor: themeColors.tint + '20' },
                  ]}>
                  <ThemedText style={{ fontWeight: '600', fontSize: 18, color: themeColors.tint }}>
                    1
                  </ThemedText>
                </View>
              </View>

              <ThemedText style={[styles.mockArchetype, { marginTop: 12 }]}>
                The Leader
              </ThemedText>

              <View style={{ marginTop: 12 }}>
                <ThemedText style={styles.mockSectionLabel}>Key Traits:</ThemedText>
                <ThemedText style={styles.mockTrait}>• Independent</ThemedText>
                <ThemedText style={styles.mockTrait}>• Ambitious</ThemedText>
                <ThemedText style={styles.mockTrait}>• Determined</ThemedText>
              </View>

              <View style={{ marginTop: 12 }}>
                <ThemedText style={styles.mockSectionLabel}>Career Paths:</ThemedText>
                <ThemedText style={styles.mockTrait}>• Entrepreneur</ThemedText>
                <ThemedText style={styles.mockTrait}>• Executive</ThemedText>
                <ThemedText style={styles.mockTrait}>• Manager</ThemedText>
              </View>

              <View style={{ marginTop: 12 }}>
                <ThemedText style={styles.mockSectionLabel}>In Love:</ThemedText>
                <ThemedText style={[styles.mockLoveText, { marginTop: 6 }]}>
                  You are a passionate leader in love. You take charge and expect loyalty.
                </ThemedText>
              </View>

              <View style={styles.mockLuckyContainer}>
                <View style={styles.mockLuckyBox}>
                  <ThemedText style={styles.mockLuckyLabel}>Lucky Color</ThemedText>
                  <ThemedText style={{ fontWeight: '600', marginTop: 6 }}>Red</ThemedText>
                </View>
                <View style={styles.mockLuckyBox}>
                  <ThemedText style={styles.mockLuckyLabel}>Lucky Day</ThemedText>
                  <ThemedText style={{ fontWeight: '600', marginTop: 6 }}>Sunday</ThemedText>
                </View>
              </View>
            </View>

            {/* Horoscope Card */}
            <View
              style={[
                styles.mockCard,
                {
                  backgroundColor:
                    colorScheme === 'dark'
                      ? 'rgba(255, 215, 0, 0.1)'
                      : 'rgba(255, 215, 0, 0.08)',
                  borderLeftColor: '#FFD700',
                },
              ]}>
              <ThemedText style={{ fontWeight: '600' }}>🌟 Today&apos;s Horoscope</ThemedText>
              <ThemedText style={[styles.mockHoroscopeText, { marginTop: 12 }]}>
                As a Leader, you may find that today brings new opportunities to take charge.
                Your natural confidence will guide you.
              </ThemedText>
            </View>

            <View
              style={[
                styles.mockButton,
                { backgroundColor: themeColors.tint, marginTop: 16, marginBottom: 20 },
              ]}>
              <ThemedText style={styles.mockButtonText}>Get Another Report</ThemedText>
            </View>
          </View>
        </View>

        {/* Features List */}
        <View style={styles.featuresContainer}>
          <ThemedText type="defaultSemiBold" style={styles.featuresTitle}>
            ✨ Key Features
          </ThemedText>

          <FeatureItem
            icon="📝"
            title="User Input"
            description="Users enter their full name and birth date (MM/DD/YYYY format)"
          />

          <FeatureItem
            icon="🔢"
            title="Numerology Calculations"
            description="Calculates Life Path, Expression, and Soul Urge numbers automatically"
          />

          <FeatureItem
            icon="📊"
            title="Detailed Reports"
            description="Shows archetype traits, career paths, love insights, and lucky days/colors"
          />

          <FeatureItem
            icon="🌟"
            title="Daily Horoscope"
            description="Personalized horoscope reading based on numerology numbers"
          />

          <FeatureItem
            icon="🌙"
            title="Dark Mode Support"
            description="Fully supports light and dark themes based on device settings"
          />

          <FeatureItem
            icon="📱"
            title="Cross-Platform"
            description="Works on Android, iOS, and web platforms seamlessly"
          />
        </View>

        {/* How It Works */}
        <View style={styles.howItWorksContainer}>
          <ThemedText type="defaultSemiBold" style={styles.howItWorksTitle}>
            📚 How It Works
          </ThemedText>

          <StepItem number="1" title="Enter Your Data" description="Full name and birth date" />
          <StepItem number="2" title="Calculate Numbers" description="Life Path, Expression, Soul Urge" />
          <StepItem number="3" title="Generate Report" description="Detailed numerology insights" />
          <StepItem number="4" title="View Results" description="Read your personalized horoscope" />
          <StepItem number="5" title="Get Another" description="Generate reports for other people" />
        </View>
      </ThemedView>
    </ScrollView>
  );
}

function FeatureItem({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <View style={styles.featureItem}>
      <ThemedText style={styles.featureIcon}>{icon}</ThemedText>
      <View style={{ flex: 1 }}>
        <ThemedText style={{ fontWeight: '600' }}>{title}</ThemedText>
        <ThemedText style={{ fontSize: 12, opacity: 0.6, marginTop: 2 }}>
          {description}
        </ThemedText>
      </View>
    </View>
  );
}

function StepItem({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <View style={styles.stepItem}>
      <View style={styles.stepNumber}>
        <ThemedText style={{ fontWeight: 'bold', color: '#fff' }}>{number}</ThemedText>
      </View>
      <View style={{ flex: 1 }}>
        <ThemedText style={{ fontWeight: '600' }}>{title}</ThemedText>
        <ThemedText style={{ fontSize: 12, opacity: 0.6, marginTop: 2 }}>
          {description}
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
    marginTop: 10,
  },
  screenContainer: {
    marginBottom: 24,
  },
  screenTitle: {
    fontSize: 14,
    marginBottom: 8,
  },
  mockScreen: {
    borderWidth: 2,
    borderRadius: 12,
    padding: 12,
    minHeight: 400,
  },
  mockText: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  mockSubtext: {
    fontSize: 12,
    opacity: 0.6,
    textAlign: 'center',
  },
  mockForm: {
    marginVertical: 16,
  },
  mockLabel: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.7,
  },
  mockInput: {
    borderWidth: 2,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginTop: 6,
  },
  mockButton: {
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  mockButtonText: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#fff',
  },
  mockInfo: {
    marginTop: 16,
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  mockInfoTitle: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 8,
  },
  mockInfoItem: {
    fontSize: 12,
    marginVertical: 4,
  },
  mockReportHeader: {
    paddingVertical: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  mockCard: {
    borderLeftWidth: 4,
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  mockCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  mockNumberCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mockArchetype: {
    fontSize: 14,
    color: '#8B7B7B',
    fontWeight: '500',
  },
  mockSectionLabel: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.6,
    textTransform: 'uppercase',
  },
  mockTrait: {
    fontSize: 12,
    marginTop: 4,
  },
  mockLoveText: {
    fontSize: 12,
    lineHeight: 18,
  },
  mockLuckyContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  mockLuckyBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 8,
    alignItems: 'center',
  },
  mockLuckyLabel: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.6,
  },
  mockHoroscopeText: {
    fontSize: 12,
    lineHeight: 18,
  },
  featuresContainer: {
    marginVertical: 20,
    paddingHorizontal: 12,
  },
  featuresTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  featureIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  howItWorksContainer: {
    marginVertical: 20,
    paddingHorizontal: 12,
  },
  howItWorksTitle: {
    fontSize: 16,
    marginBottom: 12,
  },
  stepItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#0a7ea4',
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#0a7ea4',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
});
