import { View, StyleSheet, TouchableOpacity, ScrollView, TextInput, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { StatusBar } from 'expo-status-bar';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';
import { Image } from 'expo-image';

const CATEGORIES = [
    { id: 'all', label: 'All' },
    { id: 'sleep', label: 'Sleep' },
    { id: 'anxiety', label: 'Anxiety' },
    { id: 'focus', label: 'Focus' },
    { id: 'sounds', label: 'Sounds' },
];

const RECOMMENDED_COURSES = [
    {
        id: '1',
        title: 'Deep Sleep Journey',
        duration: '15 min',
        instructor: 'Dr. Sarah',
        color: '#7E61A8',
        icon: 'weather-night',
    },
    {
        id: '2',
        title: 'Morning Clarity',
        duration: '10 min',
        instructor: 'Numa Guide',
        color: '#6AD5B1',
        icon: 'white-balance-sunny',
    },
    {
        id: '3',
        title: 'Overcome Anxiety',
        duration: '20 min',
        instructor: 'Dr. John',
        color: '#8CB1E0',
        icon: 'waves',
    },
];

const RECENT_SOUNDS = [
    { id: 's1', title: 'Rain on Leaves', duration: '45 min', color: '#E3F2FD' },
    { id: 's2', title: 'Brown Noise', duration: '60 min', color: '#F3EDF7' },
];

export default function DiscoverScreen() {
    const insets = useSafeAreaInsets();
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState('all');

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            <ScrollView
                contentContainerStyle={[styles.scrollContent, { paddingTop: Math.max(insets.top, 20) }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <ThemedText style={styles.headerTitle}>Discover</ThemedText>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Feather name="search" size={20} color="#ADB5BD" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search for meditations, sounds..."
                        placeholderTextColor="#ADB5BD"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')} style={styles.clearButton}>
                            <Feather name="x-circle" size={18} color="#ADB5BD" />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Categories */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoriesContainer}
                >
                    {CATEGORIES.map((category) => {
                        const isActive = activeCategory === category.id;
                        return (
                            <TouchableOpacity
                                key={category.id}
                                style={[styles.categoryPill, isActive && styles.categoryPillActive]}
                                onPress={() => setActiveCategory(category.id)}
                            >
                                <ThemedText style={[styles.categoryText, isActive && styles.categoryTextActive]}>
                                    {category.label}
                                </ThemedText>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>

                {/* Recommended Section */}
                <View style={styles.sectionHeader}>
                    <ThemedText style={styles.sectionTitle}>Recommended for you</ThemedText>
                    <TouchableOpacity>
                        <ThemedText style={styles.seeAllText}>See all</ThemedText>
                    </TouchableOpacity>
                </View>

                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.horizontalScrollContent}
                    style={styles.horizontalScroll}
                >
                    {RECOMMENDED_COURSES.map((course) => (
                        <TouchableOpacity
                            key={course.id}
                            style={[styles.courseCard, { backgroundColor: course.color }]}
                        >
                            <View style={styles.courseIconContainer}>
                                <MaterialCommunityIcons name={course.icon as any} size={28} color="#ffffff" />
                            </View>
                            <View style={styles.courseContent}>
                                <ThemedText style={styles.courseTitle}>{course.title}</ThemedText>
                                <View style={styles.courseMeta}>
                                    <Feather name="clock" size={12} color="rgba(255,255,255,0.8)" />
                                    <ThemedText style={styles.courseDuration}>{course.duration}</ThemedText>
                                    <ThemedText style={styles.courseDot}>•</ThemedText>
                                    <ThemedText style={styles.courseInstructor}>{course.instructor}</ThemedText>
                                </View>
                            </View>
                            <TouchableOpacity style={styles.playButton}>
                                <Feather name="play" size={16} color={course.color} />
                            </TouchableOpacity>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Recent Sounds Section */}
                <View style={[styles.sectionHeader, { marginTop: 12 }]}>
                    <ThemedText style={styles.sectionTitle}>Ambient Sounds</ThemedText>
                </View>

                <View style={styles.soundsGrid}>
                    {RECENT_SOUNDS.map((sound) => (
                        <TouchableOpacity
                            key={sound.id}
                            style={[styles.soundCard, { backgroundColor: sound.color }]}
                        >
                            <View style={styles.soundPlayIcon}>
                                <Feather name="music" size={24} color="#674B92" />
                            </View>
                            <ThemedText style={styles.soundTitle}>{sound.title}</ThemedText>
                            <ThemedText style={styles.soundDuration}>{sound.duration}</ThemedText>
                        </TouchableOpacity>
                    ))}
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
        marginBottom: 24,
        paddingTop: 10,
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#343A40',
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        borderRadius: 16,
        paddingHorizontal: 16,
        height: 52,
        marginBottom: 24,
        borderWidth: 1,
        borderColor: '#E9ECEF',
    },
    searchIcon: {
        marginRight: 10,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#212529',
        height: '100%',
    },
    clearButton: {
        padding: 4,
    },
    categoriesContainer: {
        paddingBottom: 32,
        gap: 12,
    },
    categoryPill: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        backgroundColor: '#F8F9FA',
        borderWidth: 1,
        borderColor: '#E9ECEF',
    },
    categoryPillActive: {
        backgroundColor: '#343A40', // Dark pill for active state to stand out
        borderColor: '#343A40',
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#6C757D',
    },
    categoryTextActive: {
        color: '#ffffff',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#343A40',
    },
    seeAllText: {
        color: '#9e85d6', // Numa purple
        fontSize: 14,
        fontWeight: '600',
    },
    horizontalScroll: {
        marginHorizontal: -24,
        marginBottom: 24,
    },
    horizontalScrollContent: {
        paddingHorizontal: 24,
        gap: 16,
        paddingBottom: 8, // For any subtle shadows
    },
    courseCard: {
        width: 260,
        height: 160,
        borderRadius: 20,
        padding: 20,
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
    },
    courseIconContainer: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    courseContent: {
        justifyContent: 'flex-end',
    },
    courseTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 8,
    },
    courseMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    courseDuration: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 13,
        fontWeight: '500',
        marginLeft: 4,
    },
    courseDot: {
        color: 'rgba(255,255,255,0.6)',
        marginHorizontal: 8,
        fontSize: 12,
    },
    courseInstructor: {
        color: 'rgba(255,255,255,0.9)',
        fontSize: 13,
        fontWeight: '500',
    },
    playButton: {
        position: 'absolute',
        bottom: 20,
        right: 20,
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 3,
        paddingLeft: 3, // Optical alignment for play icon
    },
    soundsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 16,
    },
    soundCard: {
        flex: 1,
        borderRadius: 20,
        padding: 20,
        alignItems: 'flex-start',
    },
    soundPlayIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#ffffff',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 1,
    },
    soundTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#343A40',
        marginBottom: 4,
    },
    soundDuration: {
        fontSize: 13,
        color: '#6C757D',
        fontWeight: '500',
    }
});
