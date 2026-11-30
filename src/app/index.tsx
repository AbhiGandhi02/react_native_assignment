import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const COLORS = {
  navy: '#14213D',
  navyLight: '#24365E',
  amber: '#FCA311',
  cream: '#FAF7F0',
  white: '#FFFFFF',
  textDark: '#1B1B1B',
  textMuted: '#5C6070',
  border: '#E2DED3',
};

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <View style={styles.header}>
        <View style={styles.brandRow}>
          <View style={styles.logoBadge}>
            <Text style={styles.logoText}>CS</Text>
          </View>
          <View style={styles.brandTextGroup}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <View style={styles.locationTextGroup}>
            <Text style={styles.locationLabel}>Campus counter near</Text>
            <Text style={styles.locationValue} numberOfLines={1}>
              North Campus · Hostel Block C
            </Text>
          </View>
          <View style={styles.openPill}>
            <Text style={styles.openPillText}>Open</Text>
          </View>
        </View>

        <TextInput
          style={styles.searchInput}
          placeholder="Search notebooks, snacks, bottles, lamps…"
          placeholderTextColor={COLORS.textMuted}
          returnKeyType="search"
          accessibilityLabel="Search campus essentials"
        />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionMeta}>5 aisles</Text>
        </View>
        <Text style={styles.sectionIntro}>
          Everything you need between lectures, labs and late-night study
          sessions. Browse stationery, snacks, study gear, water bottles and
          room essentials picked for campus life.
        </Text>

        <View style={styles.infoBanner}>
          <Text style={styles.infoTitle}>Exam week ready</Text>
          <Text style={styles.infoBody}>
            Highlighters, sticky notes and energy snacks are restocked every
            Monday at the Student Centre counter.
          </Text>
        </View>

        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionTitle}>How CampusStore works</Text>
        </View>
        <View style={styles.stepRow}>
          <Text style={styles.stepNumber}>1</Text>
          <Text style={styles.stepText}>Pick a category that fits your day.</Text>
        </View>
        <View style={styles.stepRow}>
          <Text style={styles.stepNumber}>2</Text>
          <Text style={styles.stepText}>Browse items stocked near your hostel.</Text>
        </View>
        <View style={styles.stepRow}>
          <Text style={styles.stepNumber}>3</Text>
          <Text style={styles.stepText}>Grab it at the campus counter between classes.</Text>
        </View>

        <Text style={styles.footerNote}>
          Counter hours: 8:00 AM – 10:00 PM, Monday to Saturday
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.navy,
  },
  header: {
    backgroundColor: COLORS.navy,
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 20,
    gap: 14,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  logoBadge: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: COLORS.amber,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoText: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.navy,
  },
  brandTextGroup: {
    flex: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: COLORS.white,
  },
  tagline: {
    fontSize: 14,
    color: '#C9D1E3',
    marginTop: 2,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.navyLight,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    gap: 8,
  },
  locationTextGroup: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 12,
    color: '#C9D1E3',
  },
  locationValue: {
    marginTop: 2,
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.white,
  },
  openPill: {
    backgroundColor: COLORS.amber,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  openPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.navy,
  },
  searchInput: {
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 15,
    color: COLORS.textDark,
  },
  scroll: {
    flex: 1,
    backgroundColor: COLORS.cream,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 8,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: COLORS.textDark,
  },
  sectionMeta: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textMuted,
  },
  sectionIntro: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.textMuted,
    marginBottom: 20,
  },
  infoBanner: {
    backgroundColor: COLORS.white,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.amber,
    borderRadius: 12,
    padding: 16,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 4,
  },
  infoBody: {
    fontSize: 14,
    lineHeight: 20,
    color: COLORS.textMuted,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: COLORS.navy,
    color: COLORS.white,
    textAlign: 'center',
    lineHeight: 28,
    fontWeight: '700',
    overflow: 'hidden',
  },
  stepText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textDark,
  },
  footerNote: {
    marginTop: 16,
    fontSize: 13,
    color: COLORS.textMuted,
    textAlign: 'center',
  },
});
