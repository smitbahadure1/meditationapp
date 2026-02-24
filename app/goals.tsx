import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const GOALS = [
    { id: 'feel_calmer', label: 'Feel calmer' },
    { id: 'stay_consistent', label: 'Stay consistent' },
    { id: 'release_tension', label: 'Release tension' },
    { id: 'build_habits', label: 'Build habits' },
    { id: 'improve_my_mood', label: 'Improve my mood' },
    { id: 'sleep_better', label: 'Sleep better' },
    { id: 'understand_emotions', label: 'Understand my emotions' },
    { id: 'reduce_stress', label: 'Reduce stress' },
    { id: 'breathe_better', label: 'Breathe better' },
    { id: 'move_gently', label: 'Move gently' },
    { id: 'stay_present', label: 'Stay present' },
];

export default function GoalsScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    // We allow multiple selections here
    const [selectedGoals, setSelectedGoals] = useState<Set<string>>(new Set());

    const toggleGoal = (id: string) => {
        const newSelected = new Set(selectedGoals);
        if (newSelected.has(id)) {
            newSelected.delete(id);
        } else {
            newSelected.add(id);
        }
        setSelectedGoals(newSelected);
    };

    const handleNext = () => {
        if (selectedGoals.size > 0) {
            // @ts-ignore
            router.push('/checkin');
        }
    };

    const handleSkip = () => {
        // @ts-ignore
        router.replace('/(tabs)');
    };

    const handleBack = () => {
        router.back();
    };

    return (
        <View style={[styles.container, { paddingTop: Math.max(insets.top, 20) }]}>
            <StatusBar style="dark" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                    <Feather name="chevron-left" size={24} color="#495057" />
                </TouchableOpacity>
                <TouchableOpacity onPress={handleSkip}>
                    <ThemedText style={styles.skipText}>Skip</ThemedText>
                </TouchableOpacity>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressBarContainer}>
                <View style={styles.progressBarBg}>
                    {/* The bar is further along than the previous screen */}
                    <View style={[styles.progressBarFill, { width: '60%' }]} />
                </View>
            </View>

            {/* Content Container */}
            <View style={styles.contentContainer}>

                {/* Title */}
                <ThemedText type="title" style={styles.title}>
                    What would you like <ThemedText type="title" style={styles.titleHighlight}>Numa</ThemedText> to help you with?
                </ThemedText>

                {/* Options / Pills */}
                <View style={styles.pillsContainer}>
                    {GOALS.map((goal) => {
                        const isSelected = selectedGoals.has(goal.id);
                        return (
                            <TouchableOpacity
                                key={goal.id}
                                style={[
                                    styles.pill,
                                    isSelected && styles.pillSelected
                                ]}
                                onPress={() => toggleGoal(goal.id)}
                            >
                                <ThemedText style={[
                                    styles.pillText,
                                    isSelected && styles.pillTextSelected
                                ]}>
                                    {goal.label}
                                </ThemedText>
                                {isSelected && (
                                    <View style={styles.checkIconContainer}>
                                        <MaterialIcons name="check-circle" size={16} color="#9e85d6" />
                                    </View>
                                )}
                            </TouchableOpacity>
                        );
                    })}
                </View>

            </View>

            {/* Bottom Section */}
            <View style={[styles.bottomSection, { paddingBottom: Math.max(insets.bottom, 24) }]}>
                <TouchableOpacity
                    style={[styles.button, selectedGoals.size === 0 && styles.buttonDisabled]}
                    onPress={handleNext}
                    disabled={selectedGoals.size === 0}
                >
                    <ThemedText style={styles.buttonText}>Next</ThemedText>
                </TouchableOpacity>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#ffffff',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 24,
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        justifyContent: 'center',
        alignItems: 'center',
    },
    skipText: {
        color: '#495057',
        fontSize: 14,
        fontWeight: '500',
    },
    progressBarContainer: {
        paddingHorizontal: 24,
        marginBottom: 32,
    },
    progressBarBg: {
        height: 6,
        backgroundColor: '#F3F0FA',
        borderRadius: 3,
        width: '100%',
    },
    progressBarFill: {
        height: 6,
        backgroundColor: '#9e85d6',
        borderRadius: 3,
    },
    contentContainer: {
        flex: 1,
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 24,
        fontWeight: '800',
        color: '#343A40',
        marginBottom: 24,
        lineHeight: 32,
    },
    titleHighlight: {
        fontSize: 24,
        fontWeight: '800',
        color: '#9e85d6',
        lineHeight: 32,
    },
    pillsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    pill: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        paddingHorizontal: 18,
        borderRadius: 24, // High border radius for pill shape
        backgroundColor: '#F8F9FA',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    pillSelected: {
        backgroundColor: '#F6F3FB', // Light purple bg
        borderColor: '#D4C6ED', // Subtle purple border
    },
    pillText: {
        fontSize: 14,
        color: '#495057',
        fontWeight: '500',
    },
    pillTextSelected: {
        color: '#343A40',
        marginRight: 6, // Make room for check icon if needed
    },
    checkIconContainer: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    bottomSection: {
        paddingHorizontal: 24,
        paddingTop: 16,
    },
    button: {
        backgroundColor: '#9e85d6',
        width: '100%',
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: 'center',
    },
    buttonDisabled: {
        backgroundColor: '#D4C6ED', // Lighter purple when disabled
        opacity: 0.8,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '600',
    }
});
