import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useMemo } from 'react';
import {
    ScrollView,
    StyleSheet,
    TouchableOpacity,
    View,
} from 'react-native';

interface NumberInfo {
  name: string;
  traits: string[];
  career: string[];
  love: string;
  lucky_color: string;
  lucky_day: string;
}

interface ReportData {
  name: string;
  birthDate: string;
  lifePathNumber: number;
  expressionNumber: number;
  soulUrgeNumber: number;
  lifePathInfo: NumberInfo;
  expressionInfo: NumberInfo;
  soulUrgeInfo: NumberInfo;
  todayReading: string;
}

export default function NumerologyReportScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const params = useLocalSearchParams();

  const reportData = useMemo(() => {
    if (!params.reportData) return null;
    try {
      return JSON.parse(params.reportData as string) as ReportData;
    } catch {
      return null;
    }
  }, [params.reportData]);

  if (!reportData) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Error loading report data</ThemedText>
      </ThemedView>
    );
  }

  const themeColors = Colors[colorScheme];

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: themeColors.background }}
      contentContainerStyle={{ paddingBottom: 30 }}>
      <ThemedView style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <ThemedText style={{ fontSize: 24 }}>←</ThemedText>
          </TouchableOpacity>
          <ThemedText type="title" style={styles.headerTitle}>
            Your Report
          </ThemedText>
          <View style={{ width: 24 }} />
        </View>

        {/* Name & Date */}
        <View style={[styles.card, { borderLeftColor: themeColors.tint, borderLeftWidth: 4 }]}>
          <ThemedText type="defaultSemiBold" style={styles.cardLabel}>
            {reportData.name}
          </ThemedText>
          <ThemedText style={{ opacity: 0.6, marginTop: 4 }}>
            Born: {reportData.birthDate}
          </ThemedText>
        </View>

        {/* Life Path Number */}
        <NumberCard
          number={reportData.lifePathNumber}
          title="Life Path Number"
          subtitle="Your core life purpose"
          info={reportData.lifePathInfo}
          themeColors={themeColors}
          backgroundColor={`rgba(255, 100, 100, ${colorScheme === 'dark' ? 0.1 : 0.08})`}
        />

        {/* Expression Number */}
        <NumberCard
          number={reportData.expressionNumber}
          title="Expression Number"
          subtitle="Your natural talents & abilities"
          info={reportData.expressionInfo}
          themeColors={themeColors}
          backgroundColor={`rgba(100, 200, 255, ${colorScheme === 'dark' ? 0.1 : 0.08})`}
        />

        {/* Soul Urge Number */}
        <NumberCard
          number={reportData.soulUrgeNumber}
          title="Soul Urge Number"
          subtitle="Your inner desires & motivations"
          info={reportData.soulUrgeInfo}
          themeColors={themeColors}
          backgroundColor={`rgba(200, 100, 255, ${colorScheme === 'dark' ? 0.1 : 0.08})`}
        />

        {/* Today's Horoscope */}
        <View
          style={[
            styles.card,
            {
              backgroundColor:
                colorScheme === 'dark'
                  ? 'rgba(255, 215, 0, 0.1)'
                  : 'rgba(255, 215, 0, 0.08)',
              borderLeftColor: '#FFD700',
              borderLeftWidth: 4,
            },
          ]}>
          <ThemedText type="defaultSemiBold" style={styles.horoscopeTitle}>
            🌟 Today&apos;s Horoscope
          </ThemedText>
          <ThemedText style={[styles.horoscopeText, { marginTop: 12 }]}>
            {reportData.todayReading}
          </ThemedText>
        </View>

        {/* Action Button */}
        <TouchableOpacity
          style={[styles.button, { backgroundColor: themeColors.tint }]}
          onPress={() => router.push('/numerology')}>
          <ThemedText style={[styles.buttonText, { color: colorScheme === 'dark' ? '#000' : '#fff' }]}>
            Get Another Report
          </ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ScrollView>
  );
}

function NumberCard({
  number,
  title,
  subtitle,
  info,
  themeColors,
  backgroundColor,
}: {
  number: number;
  title: string;
  subtitle: string;
  info: NumberInfo;
  themeColors: any;
  backgroundColor: string;
}) {
  return (
    <View style={[styles.card, { backgroundColor }]}>
      <View style={styles.numberRow}>
        <View>
          <ThemedText type="defaultSemiBold">{title}</ThemedText>
          <ThemedText style={{ fontSize: 12, opacity: 0.6, marginTop: 2 }}>
            {subtitle}
          </ThemedText>
        </View>
        <View
          style={[
            styles.numberCircle,
            { borderColor: themeColors.tint, backgroundColor: themeColors.tint + '20' },
          ]}>
          <ThemedText type="defaultSemiBold" style={{ fontSize: 24, color: themeColors.tint }}>
            {number}
          </ThemedText>
        </View>
      </View>

      <View style={{ marginTop: 16 }}>
        <ThemedText type="defaultSemiBold" style={styles.archetype}>
          {info.name}
        </ThemedText>

        <View style={{ marginTop: 12 }}>
          <ThemedText style={styles.sectionLabel}>Key Traits:</ThemedText>
          <View style={styles.traitsList}>
            {info.traits.map((trait, idx) => (
              <ThemedText key={idx} style={styles.trait}>
                • {trait}
              </ThemedText>
            ))}
          </View>
        </View>

        <View style={{ marginTop: 12 }}>
          <ThemedText style={styles.sectionLabel}>Career Paths:</ThemedText>
          <View style={styles.careerList}>
            {info.career.map((job, idx) => (
              <ThemedText key={idx} style={styles.career}>
                • {job}
              </ThemedText>
            ))}
          </View>
        </View>

        <View style={{ marginTop: 12 }}>
          <ThemedText style={styles.sectionLabel}>In Love:</ThemedText>
          <ThemedText style={[styles.loveText, { marginTop: 6 }]}>{info.love}</ThemedText>
        </View>

        <View style={styles.luckyContainer}>
          <View style={styles.luckyBox}>
            <ThemedText style={styles.luckyLabel}>Lucky Color</ThemedText>
            <ThemedText type="defaultSemiBold" style={{ marginTop: 6 }}>
              {info.lucky_color}
            </ThemedText>
          </View>
          <View style={styles.luckyBox}>
            <ThemedText style={styles.luckyLabel}>Lucky Day</ThemedText>
            <ThemedText type="defaultSemiBold" style={{ marginTop: 6 }}>
              {info.lucky_day}
            </ThemedText>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
  },
  card: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 18,
  },
  numberRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  numberCircle: {
    width: 70,
    height: 70,
    borderRadius: 35,
    borderWidth: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  archetype: {
    fontSize: 16,
    color: '#8B7B7B',
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '600',
    opacity: 0.7,
    textTransform: 'uppercase',
  },
  traitsList: {
    marginTop: 8,
    gap: 6,
  },
  trait: {
    fontSize: 13,
    lineHeight: 18,
  },
  careerList: {
    marginTop: 8,
    gap: 6,
  },
  career: {
    fontSize: 13,
    lineHeight: 18,
  },
  loveText: {
    fontSize: 13,
    lineHeight: 18,
  },
  luckyContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 16,
  },
  luckyBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  luckyLabel: {
    fontSize: 11,
    fontWeight: '600',
    opacity: 0.6,
  },
  horoscopeTitle: {
    fontSize: 16,
  },
  horoscopeText: {
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    paddingVertical: 16,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
