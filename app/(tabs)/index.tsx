import { View, StyleSheet, TouchableOpacity, ScrollView, Platform, Alert } from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Feather, MaterialIcons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

const MOODS = [
  { id: 'good', label: 'Good', icon: 'emoticon-happy-outline' },
  { id: 'sad', label: 'Sad', icon: 'emoticon-sad-outline' },
  { id: 'stressed', label: 'Stressed', icon: 'emoticon-frown-outline' },
  { id: 'anxious', label: 'Anxious', icon: 'emoticon-neutral-outline' },
  { id: 'angry', label: 'Angry', icon: 'emoticon-angry-outline' },
];

export default function HomeScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // In a real app this would come from global state or database
  const [savedMood, setSavedMood] = useState<string | null>('stressed');

  const handleAction = (feature: string) => {
    Alert.alert(feature, 'This feature is coming soon!');
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={[styles.scrollContent, { paddingTop: Math.max(insets.top, 20) }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            {/* Placeholder for the user avatar, using a sample from UI given we don't have the exact image yet */}
            <View style={styles.avatar}>
              <Feather name="user" size={24} color="#6C757D" />
            </View>
            <View style={styles.headerTextContainer}>
              <ThemedText style={styles.greetingHeader}>Hi, Onyinye</ThemedText>
              <ThemedText style={styles.greetingSub}>Here's where you are today.</ThemedText>
            </View>
          </View>

          <TouchableOpacity style={styles.bellButton} onPress={() => handleAction('Notifications')}>
            <Feather name="bell" size={20} color="#495057" />
          </TouchableOpacity>
        </View>

        {/* Today's Mood Section */}
        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Today's mood</ThemedText>
        </View>

        <View style={styles.moodCard}>
          <View style={styles.moodsContainer}>
            {MOODS.map((mood) => {
              const isSelected = savedMood === mood.id;
              return (
                <TouchableOpacity
                  key={mood.id}
                  style={styles.moodItem}
                  onPress={() => setSavedMood(mood.id)}
                >
                  <View style={[styles.moodIconWrapper, isSelected && styles.moodIconWrapperSelected]}>
                    <MaterialCommunityIcons
                      name={mood.icon as any}
                      size={28}
                      color={isSelected ? '#343A40' : '#868E96'}
                    />
                  </View>
                  <ThemedText style={[styles.moodLabel, isSelected && styles.moodLabelSelected]}>
                    {mood.label}
                  </ThemedText>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        {/* Mood saved feedback */}
        <View style={styles.moodSavedContainer}>
          <MaterialIcons name="check-circle" size={16} color="#6AD5B1" />
          <ThemedText style={styles.moodSavedText}>Mood saved for today</ThemedText>
        </View>

        {/* Right now Section */}
        <View style={styles.sectionHeader}>
          <ThemedText style={styles.sectionTitle}>Right now</ThemedText>
        </View>

        <View style={styles.rightNowContainer}>
          <LinearGradient
            colors={['#7E61A8', '#674B92']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.heroCard}
          >
            {/* Top corner arrows - generic representation */}
            <View style={styles.heroArrows}>
              <Feather name="chevron-left" size={20} color="rgba(255,255,255,0.6)" />
              <Feather name="chevron-right" size={20} color="#ffffff" style={{ marginLeft: 8 }} />
            </View>

            <ThemedText style={styles.heroTitle}>Breathe Easy</ThemedText>
            <ThemedText style={styles.heroSubtitle}>
              A fast reset to calm your{'\n'}nervous system.
            </ThemedText>

            <View style={styles.heroBottomRow}>
              <View style={styles.heroDuration}>
                <Feather name="headphones" size={16} color="#ffffff" />
                <ThemedText style={styles.heroDurationText}>1 min</ThemedText>
              </View>

              <TouchableOpacity
                style={styles.heroStartButton}
                onPress={() => handleAction('Breathe Easy Exercise')}
              >
                <ThemedText style={styles.heroStartText}>Start</ThemedText>
              </TouchableOpacity>
            </View>
          </LinearGradient>

          {/* Pagination dots below card */}
          <View style={styles.paginationDots}>
            <View style={[styles.dot, styles.dotActive]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        </View>

        {/* Mind-body toolkit Section */}
        <View style={[styles.sectionHeader, styles.toolkitHeader]}>
          <ThemedText style={styles.sectionTitle}>Mind-body toolkit</ThemedText>
          <TouchableOpacity onPress={() => handleAction('Toolkit Library')}>
            <ThemedText style={styles.seeAllText}>See all</ThemedText>
          </TouchableOpacity>
        </View>

        <View style={styles.toolkitGrid}>
          {/* Breathe Card */}
          <TouchableOpacity
            style={[styles.toolkitCard, { backgroundColor: '#F3EDF7' }]}
            onPress={() => handleAction('Breathe Tool')}
          >
            <View style={styles.toolkitCardHeader}>
              <ThemedText style={styles.toolkitCardTitle}>Breathe</ThemedText>
              <Feather name="chevron-right" size={18} color="#495057" />
            </View>
            {/* Illustration placeholder block */}
            <View style={styles.toolkitImagePlaceholder} />
          </TouchableOpacity>

          {/* Move Card */}
          <TouchableOpacity
            style={[styles.toolkitCard, { backgroundColor: '#E3F2FD' }]}
            onPress={() => handleAction('Move Tool')}
          >
            <View style={styles.toolkitCardHeader}>
              <ThemedText style={styles.toolkitCardTitle}>Move</ThemedText>
              <Feather name="chevron-right" size={18} color="#495057" />
            </View>
            <View style={styles.toolkitImagePlaceholder} />
          </TouchableOpacity>

          {/* Reset Card */}
          <TouchableOpacity
            style={[styles.toolkitCard, { backgroundColor: '#E8F5E9' }]}
            onPress={() => handleAction('Reset Tool')}
          >
            <View style={styles.toolkitCardHeader}>
              <ThemedText style={styles.toolkitCardTitle}>Reset</ThemedText>
              <Feather name="chevron-right" size={18} color="#495057" />
            </View>
            <View style={styles.toolkitImagePlaceholder} />
          </TouchableOpacity>

          {/* Journal Card */}
          <TouchableOpacity
            style={[styles.toolkitCard, { backgroundColor: '#FFF3E0' }]}
            onPress={() => handleAction('Journal Tool')}
          >
            <View style={styles.toolkitCardHeader}>
              <ThemedText style={styles.toolkitCardTitle}>Journal</ThemedText>
              <Feather name="chevron-right" size={18} color="#495057" />
            </View>
            <View style={styles.toolkitImagePlaceholder} />
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FCFCFC',
  },
  scrollContent: {
    paddingHorizontal: 24,
    paddingBottom: 140, // Ensure space for the floating bottom navigation bar
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 32,
    paddingTop: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E9ECEF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    overflow: 'hidden',
  },
  headerTextContainer: {
    justifyContent: 'center',
  },
  greetingHeader: {
    fontSize: 20,
    fontWeight: '700',
    color: '#343A40',
    marginBottom: 2,
  },
  greetingSub: {
    fontSize: 14,
    color: '#6C757D',
  },
  bellButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1,
    borderColor: '#E9ECEF',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
  sectionHeader: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#343A40',
  },
  moodCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#F1F3F5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
    marginBottom: 12,
  },
  moodsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  moodItem: {
    alignItems: 'center',
    flex: 1,
  },
  moodIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  moodIconWrapperSelected: {
    backgroundColor: '#EAE2FB', // Light purple for stressed selection
  },
  moodLabel: {
    fontSize: 12,
    color: '#868E96',
    fontWeight: '500',
  },
  moodLabelSelected: {
    color: '#343A40',
    fontWeight: '700',
  },
  moodSavedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  moodSavedText: {
    fontSize: 13,
    color: '#6C757D',
    marginLeft: 6,
    fontWeight: '500',
  },
  rightNowContainer: {
    marginBottom: 32,
  },
  heroCard: {
    borderRadius: 16,
    padding: 24,
    position: 'relative',
    height: 160,
  },
  heroArrows: {
    position: 'absolute',
    top: 20,
    right: 20,
    flexDirection: 'row',
  },
  heroTitle: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 4,
  },
  heroSubtitle: {
    color: 'rgba(255, 255, 255, 0.9)',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  heroBottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    position: 'absolute',
    bottom: 20,
    left: 24,
    right: 20,
  },
  heroDuration: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroDurationText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  heroStartButton: {
    backgroundColor: '#ffffff',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  heroStartText: {
    color: '#343A40',
    fontSize: 14,
    fontWeight: '700',
  },
  paginationDots: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 12,
    gap: 6,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#DEE2E6',
  },
  dotActive: {
    backgroundColor: '#6C757D',
  },
  toolkitHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
  },
  seeAllText: {
    color: '#6C757D',
    fontSize: 14,
    fontWeight: '500',
  },
  toolkitGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  toolkitCard: {
    width: '48%',
    height: 150,
    borderRadius: 16,
    padding: 16,
    overflow: 'hidden',
  },
  toolkitCardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  toolkitCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#343A40',
  },
  toolkitImagePlaceholder: {
    // Leave room for absolute positioned illustrations later
    flex: 1,
  }
});
