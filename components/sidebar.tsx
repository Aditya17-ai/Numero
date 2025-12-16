import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React, { useState } from 'react';
import {
    Animated,
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const SIDEBAR_WIDTH = 280;

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];
  const [slideAnim] = useState(new Animated.Value(isOpen ? 0 : -SIDEBAR_WIDTH));
  const accentColor = themeColors.tint;

  React.useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: isOpen ? 0 : -SIDEBAR_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isOpen, slideAnim]);

  return (
    <>
      {isOpen && (
        <TouchableOpacity
          style={styles.overlay}
          onPress={onClose}
          activeOpacity={0}
        />
      )}
      <Animated.View
        style={[
          styles.sidebarContainer,
          {
            backgroundColor: themeColors.background,
            transform: [{ translateX: slideAnim }],
          },
        ]}>
        {/* Gradient Header */}
        <View
          style={[
            styles.headerGradient,
            { backgroundColor: `${accentColor}15` },
          ]}>
          <View style={styles.header}>
            <View style={styles.iconContainer}>
              <ThemedText style={styles.iconText}>✨</ThemedText>
            </View>
            <View>
              <ThemedText type="title" style={styles.appTitle}>
                Numerology
              </ThemedText>
              <ThemedText style={styles.appSubtitle}>
                Discover Your Destiny
              </ThemedText>
            </View>
          </View>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}>

          {/* About App Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText style={styles.sectionIcon}>📱</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
                About the App
              </ThemedText>
            </View>
            <View style={[styles.sectionCard, { borderLeftColor: accentColor }]}>
              <ThemedText style={styles.sectionText}>
                Numerology is an ancient belief system that numbers have mystical significance and can reveal insights about your personality, life path, and destiny.
              </ThemedText>
            </View>
          </View>

          {/* Features List */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText style={styles.sectionIcon}>⭐</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
                Key Features
              </ThemedText>
            </View>

            <SidebarFeatureItem
              title="Life Path Number"
              description="Discover your core life purpose and destiny"
              icon="🎯"
              themeColors={themeColors}
            />
            <SidebarFeatureItem
              title="Expression Number"
              description="Understand your natural talents and abilities"
              icon="💪"
              themeColors={themeColors}
            />
            <SidebarFeatureItem
              title="Soul Urge Number"
              description="Explore your inner desires and motivations"
              icon="💖"
              themeColors={themeColors}
            />
            <SidebarFeatureItem
              title="Daily Horoscope"
              description="Get personalized insights for today"
              icon="🔮"
              themeColors={themeColors}
            />
            <SidebarFeatureItem
              title="Compatibility"
              description="Check numerology compatibility with others"
              icon="💑"
              themeColors={themeColors}
            />
            <SidebarFeatureItem
              title="Lucky Numbers"
              description="Find your lucky numbers and dates"
              icon="🍀"
              themeColors={themeColors}
            />
          </View>

          {/* How It Works */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText style={styles.sectionIcon}>🔄</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
                How It Works
              </ThemedText>
            </View>
            <View style={styles.stepContainer}>
              <StepBadge step="1" text="Enter your name & birth date" />
              <StepBadge step="2" text="We calculate your numbers" />
              <StepBadge step="3" text="Get detailed analysis" />
              <StepBadge step="4" text="Explore insights" />
            </View>
          </View>

          {/* Why Numerology */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <ThemedText style={styles.sectionIcon}>✨</ThemedText>
              <ThemedText type="defaultSemiBold" style={styles.sectionTitle}>
                Why Numerology?
              </ThemedText>
            </View>
            <BulletPoint text="Self-discovery and personal growth" />
            <BulletPoint text="Better decision making" />
            <BulletPoint text="Understanding relationships" />
            <BulletPoint text="Finding your life purpose" />
            <BulletPoint text="Ancient wisdom, modern insights" />
          </View>

          {/* Version Info */}
          <View style={[styles.section, styles.footer]}>
            <ThemedText style={styles.versionText}>
              Version 1.0.0
            </ThemedText>
            <ThemedText style={styles.copyrightText}>
              Built with Ancient Wisdom
            </ThemedText>
          </View>
        </ScrollView>
      </Animated.View>
    </>
  );
}

function SidebarFeatureItem({
  title,
  description,
  icon,
  themeColors,
}: {
  title: string;
  description: string;
  icon: string;
  themeColors: any;
}) {
  const [scaleAnim] = useState(new Animated.Value(1));

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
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
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.7}>
        <View style={[styles.featureItem, { borderLeftColor: themeColors.tint }]}>
          <View style={styles.featureIconContainer}>
            <ThemedText style={styles.featureIcon}>{icon}</ThemedText>
          </View>
          <View style={styles.featureItemContent}>
            <ThemedText type="defaultSemiBold" style={styles.featureTitle}>
              {title}
            </ThemedText>
            <ThemedText style={styles.featureDescription}>{description}</ThemedText>
          </View>
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

function StepBadge({ step, text }: { step: string; text: string }) {
  const colorScheme = useColorScheme() ?? 'light';
  const themeColors = Colors[colorScheme];

  return (
    <View
      style={[
        styles.stepBadge,
        { backgroundColor: `${themeColors.tint}20` },
      ]}>
      <View
        style={[
          styles.stepNumber,
          { backgroundColor: themeColors.tint },
        ]}>
        <ThemedText style={styles.stepNumberText}>{step}</ThemedText>
      </View>
      <ThemedText style={styles.stepText}>{text}</ThemedText>
    </View>
  );
}

function BulletPoint({ text }: { text: string }) {
  return (
    <View style={styles.bulletPointContainer}>
      <ThemedText style={styles.bullet}>•</ThemedText>
      <ThemedText style={styles.bulletText}>{text}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  },
  sidebarContainer: {
    position: 'absolute',
    left: 0,
    top: 0,
    width: SIDEBAR_WIDTH,
    height: '100%',
    borderRightWidth: 1,
    borderRightColor: 'rgba(0, 0, 0, 0.1)',
    zIndex: 10,
  },
  headerGradient: {
    paddingHorizontal: 0,
    paddingVertical: 0,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 215, 0, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  iconText: {
    fontSize: 28,
  },
  appTitle: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 2,
  },
  appSubtitle: {
    fontSize: 11,
    opacity: 0.6,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 14,
  },
  sectionIcon: {
    fontSize: 18,
    marginRight: 8,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  sectionCard: {
    borderLeftWidth: 3,
    borderRadius: 10,
    paddingLeft: 12,
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
  },
  sectionText: {
    fontSize: 12,
    lineHeight: 18,
    opacity: 0.75,
  },
  featureItem: {
    paddingLeft: 12,
    paddingVertical: 12,
    paddingRight: 8,
    borderLeftWidth: 3,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.02)',
  },
  featureIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 215, 0, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  featureIcon: {
    fontSize: 16,
  },
  featureItemContent: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 3,
  },
  featureDescription: {
    fontSize: 11,
    opacity: 0.65,
    lineHeight: 15,
  },
  stepContainer: {
    gap: 10,
  },
  stepBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 10,
    marginBottom: 8,
    backgroundColor: 'rgba(0, 0, 0, 0.03)',
  },
  stepNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  stepNumberText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#fff',
  },
  stepText: {
    fontSize: 12,
    flex: 1,
    fontWeight: '500',
  },
  bulletPointContainer: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  bullet: {
    marginRight: 10,
    marginTop: 2,
    fontSize: 12,
    fontWeight: 'bold',
  },
  bulletText: {
    flex: 1,
    fontSize: 12,
    lineHeight: 16,
    opacity: 0.75,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.08)',
    marginHorizontal: 0,
    paddingHorizontal: 16,
  },
  versionText: {
    fontSize: 11,
    opacity: 0.6,
    marginBottom: 4,
    fontWeight: '600',
  },
  copyrightText: {
    fontSize: 10,
    opacity: 0.5,
  },
});
