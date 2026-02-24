import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { StatusBar } from 'expo-status-bar';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProgressScreen() {
    const insets = useSafeAreaInsets();

    const WEEK_DAYS = [
        { day: 'M', active: true, today: false },
        { day: 'T', active: true, today: false },
        { day: 'W', active: true, today: false },
        { day: 'T', active: false, today: true }, // Not completed yet today
        { day: 'F', active: false, today: false },
        { day: 'S', active: false, today: false },
        { day: 'S', active: false, today: false },
    ];

    const STATS = [
        { id: '1', value: '42', label: 'Sessions', icon: 'headphones' },
        { id: '2', value: '3.5', label: 'Hours', icon: 'clock' },
        { id: '3', value: '5', label: 'Day Streak', icon: 'zap' },
    ];

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            <ScrollView
                contentContainerStyle={[styles.scrollContent, { paddingTop: Math.max(insets.top, 20) }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Header */}
                <View style={styles.header}>
                    <ThemedText style={styles.headerTitle}>Insights</ThemedText>
                </View>

                {/* Streak Card */}
                <View style={styles.streakCard}>
                    <View style={styles.streakHeader}>
                        <View>
                            <ThemedText style={styles.streakTitle}>Current Streak</ThemedText>
                            <View style={styles.streakValueContainer}>
                                <ThemedText style={styles.streakValue}>3</ThemedText>
                                <ThemedText style={styles.streakSubtitle}> Days</ThemedText>
                            </View>
                        </View>
                        <View style={styles.flameIconContainer}>
                            <Feather name="zap" size={32} color="#FFA94D" />
                        </View>
                    </View>

                    <View style={styles.weekContainer}>
                        {WEEK_DAYS.map((item, index) => (
                            <View key={index} style={styles.dayColumn}>
                                <View style={[
                                    styles.dayCircle,
                                    item.active && styles.dayCircleActive,
                                    item.today && styles.dayCircleToday
                                ]}>
                                    {item.active && <Feather name="check" size={16} color="#ffffff" />}
                                    {!item.active && item.today && <View style={styles.todayDot} />}
                                </View>
                                <ThemedText style={[
                                    styles.dayText,
                                    item.today ? styles.dayTextToday : (item.active ? styles.dayTextActive : {})
                                ]}>
                                    {item.day}
                                </ThemedText>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Lifetime Stats */}
                <ThemedText style={styles.sectionTitle}>Lifetime Stats</ThemedText>

                <View style={styles.statsGrid}>
                    {STATS.map((stat) => (
                        <View key={stat.id} style={styles.statCard}>
                            <View style={styles.statIconWrapper}>
                                <Feather name={stat.icon as any} size={20} color="#9e85d6" />
                            </View>
                            <ThemedText style={styles.statValue}>{stat.value}</ThemedText>
                            <ThemedText style={styles.statLabel}>{stat.label}</ThemedText>
                        </View>
                    ))}
                </View>

                {/* Recent Moods (Placeholder design) */}
                <ThemedText style={styles.sectionTitle}>Recent Moods</ThemedText>

                <View style={styles.moodLogCard}>
                    <View style={styles.moodLogRow}>
                        <View style={styles.moodLogLeft}>
                            <View style={[styles.moodLogIcon, { backgroundColor: '#EAE2FB' }]}>
                                <MaterialCommunityIcons name="emoticon-frown-outline" size={24} color="#674B92" />
                            </View>
                            <View>
                                <ThemedText style={styles.moodLogTitle}>Stressed</ThemedText>
                                <ThemedText style={styles.moodLogTime}>Today, 9:00 AM</ThemedText>
                            </View>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.moodLogRow}>
                        <View style={styles.moodLogLeft}>
                            <View style={[styles.moodLogIcon, { backgroundColor: '#E3F2FD' }]}>
                                <MaterialCommunityIcons name="emoticon-happy-outline" size={24} color="#228BE6" />
                            </View>
                            <View>
                                <ThemedText style={styles.moodLogTitle}>Good</ThemedText>
                                <ThemedText style={styles.moodLogTime}>Yesterday, 8:30 PM</ThemedText>
                            </View>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.moodLogRow}>
                        <View style={styles.moodLogLeft}>
                            <View style={[styles.moodLogIcon, { backgroundColor: '#FFF3E0' }]}>
                                <MaterialCommunityIcons name="emoticon-neutral-outline" size={24} color="#E67700" />
                            </View>
                            <View>
                                <ThemedText style={styles.moodLogTitle}>Anxious</ThemedText>
                                <ThemedText style={styles.moodLogTime}>Mon, 10:15 AM</ThemedText>
                            </View>
                        </View>
                    </View>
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
        paddingBottom: 140, // For bottom bar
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
    streakCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 24,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#F1F3F5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
        elevation: 2,
    },
    streakHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    streakTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#6C757D',
        marginBottom: 4,
    },
    streakValueContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
    },
    streakValue: {
        fontSize: 32,
        fontWeight: '800',
        color: '#343A40',
    },
    streakSubtitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#868E96',
    },
    flameIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: '#FFF4E6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    weekContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dayColumn: {
        alignItems: 'center',
    },
    dayCircle: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F8F9FA',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#E9ECEF',
    },
    dayCircleActive: {
        backgroundColor: '#9e85d6', // Numa purple
        borderColor: '#9e85d6',
    },
    dayCircleToday: {
        borderColor: '#9e85d6',
        backgroundColor: '#ffffff',
        borderWidth: 2,
    },
    todayDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#9e85d6',
    },
    dayText: {
        fontSize: 12,
        fontWeight: '500',
        color: '#ADB5BD',
    },
    dayTextActive: {
        color: '#343A40',
        fontWeight: '600',
    },
    dayTextToday: {
        color: '#9e85d6',
        fontWeight: '700',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#343A40',
        marginBottom: 16,
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 32,
        gap: 12,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#ffffff',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#F1F3F5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.03,
        shadowRadius: 8,
        elevation: 1,
    },
    statIconWrapper: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F6F3FB',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
    },
    statValue: {
        fontSize: 20,
        fontWeight: '800',
        color: '#343A40',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: '#868E96',
    },
    moodLogCard: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: '#F1F3F5',
    },
    moodLogRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 8,
    },
    moodLogLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    moodLogIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    moodLogTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: '#343A40',
        marginBottom: 4,
    },
    moodLogTime: {
        fontSize: 13,
        color: '#868E96',
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#F1F3F5',
        marginVertical: 8,
    }
});
