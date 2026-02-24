import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const TIMES = [
    { id: 'morning', label: 'Morning' },
    { id: 'afternoon', label: 'Afternoon' },
    { id: 'night', label: 'Night' },
];

export default function CheckinScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [selectedTime, setSelectedTime] = useState<string | null>(null);

    const handleNext = () => {
        if (selectedTime) {
            // @ts-ignore
            router.push('/signup'); // Change this when the next page is ready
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
                    {/* The bar is almost fully complete on this screen */}
                    <View style={[styles.progressBarFill, { width: '90%' }]} />
                </View>
            </View>

            {/* Content Container */}
            <View style={styles.contentContainer}>

                {/* Title */}
                <ThemedText type="title" style={styles.title}>
                    When should <ThemedText type="title" style={styles.titleHighlight}>Numa</ThemedText> gently check in with you?
                </ThemedText>

                {/* Options List */}
                <View style={styles.optionsList}>
                    {TIMES.map((timeOption) => {
                        const isSelected = selectedTime === timeOption.id;
                        return (
                            <TouchableOpacity
                                key={timeOption.id}
                                style={[
                                    styles.optionCard,
                                    isSelected && styles.optionCardSelected
                                ]}
                                onPress={() => setSelectedTime(timeOption.id)}
                            >
                                <ThemedText style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}>
                                    {timeOption.label}
                                </ThemedText>

                                {/* Radio Button equivalent */}
                                <View style={[styles.radioOutline, isSelected && styles.radioOutlineSelected]}>
                                    {isSelected && <View style={styles.radioInner} />}
                                </View>
                            </TouchableOpacity>
                        );
                    })}
                </View>

            </View>

            {/* Bottom Section */}
            <View style={[styles.bottomSection, { paddingBottom: Math.max(insets.bottom, 24) }]}>
                <TouchableOpacity
                    style={[styles.button, !selectedTime && styles.buttonDisabled]}
                    onPress={handleNext}
                    disabled={!selectedTime}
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
        marginBottom: 32,
        lineHeight: 32,
    },
    titleHighlight: {
        fontSize: 24,
        fontWeight: '800',
        color: '#9e85d6',
        lineHeight: 32,
    },
    optionsList: {
        gap: 16, // using slightly larger gap to match design
    },
    optionCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 18,
        paddingHorizontal: 20,
        borderRadius: 16,
        backgroundColor: '#F8F9FA',
        borderWidth: 1,
        borderColor: 'transparent',
    },
    optionCardSelected: {
        backgroundColor: '#F6F3FB', // Light purple bg
        borderColor: '#D4C6ED', // Subtle purple border
    },
    optionLabel: {
        fontSize: 16,
        color: '#495057',
        fontWeight: '600',
    },
    optionLabelSelected: {
        color: '#343A40',
    },
    radioOutline: {
        width: 22,
        height: 22,
        borderRadius: 11,
        borderWidth: 2,
        borderColor: '#DEE2E6',
        justifyContent: 'center',
        alignItems: 'center',
    },
    radioOutlineSelected: {
        borderColor: '#9e85d6',
    },
    radioInner: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#9e85d6',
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
