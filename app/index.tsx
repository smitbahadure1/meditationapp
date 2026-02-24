import { Image } from 'expo-image';
import { View, StyleSheet, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';

const ONBOARDING_DATA = [
    {
        id: 1,
        title: "Your Safe Space to Feel, Breathe and Reset",
        subtitle: "Numa helps you understand your emotions, ease tension, and regain balance at your own pace.",
        image: require('@/assets/images/onboarding/meditation.png')
    },
    {
        id: 2,
        title: "An AI Companion That Listens to You",
        subtitle: "Talk about how you feel, get clarity, and receive thoughtful reflections with kindness.",
        image: require('@/assets/images/onboarding/ai_companion.png')
    },
    {
        id: 3,
        title: "Build Little Habits That Lift Your Mood",
        subtitle: "Set micro-goals, build calming routines, and use grounding tools that meet you where you are.",
        image: require('@/assets/images/onboarding/habits.png')
    }
];

export default function OnboardingScreen() {
    const router = useRouter();
    const { width } = useWindowDimensions();
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleContinue = () => {
        if (currentIndex < ONBOARDING_DATA.length - 1) {
            setCurrentIndex(currentIndex + 1);
        } else {
            // Navigate to the feeling questionnaire
            router.replace('/feeling');
        }
    };

    const handleSkip = () => {
        // @ts-ignore
        router.replace('/(tabs)');
    };

    const currentData = ONBOARDING_DATA[currentIndex];

    // Check if it's the last page to change button text to "Begin Gently"
    const isLastPage = currentIndex === ONBOARDING_DATA.length - 1;

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            {/* Skip Button */}
            <View style={styles.header}>
                <TouchableOpacity onPress={handleSkip}>
                    <ThemedText style={styles.skipText}>Skip</ThemedText>
                </TouchableOpacity>
            </View>

            {/* Image Container with background shape */}
            <View style={styles.imageContainer}>
                <Image
                    source={currentData.image}
                    style={{ width: width * 0.8, height: width * 0.8 }}
                    contentFit="contain"
                />
            </View>

            {/* Content Container */}
            <View style={styles.contentContainer}>

                {/* Dots */}
                <View style={styles.dotsContainer}>
                    <View style={[styles.dot, currentIndex === 0 && styles.activeDot]} />
                    <View style={[styles.dot, currentIndex === 1 && styles.activeDot]} />
                    <View style={[styles.dot, currentIndex === 2 && styles.activeDot]} />
                </View>

                {/* Text */}
                <ThemedText type="title" style={styles.title}>
                    {currentData.title}
                </ThemedText>

                <ThemedText style={styles.subtitle}>
                    {currentData.subtitle}
                </ThemedText>

                {/* Continue Button */}
                <TouchableOpacity style={styles.button} onPress={handleContinue}>
                    <ThemedText style={styles.buttonText}>
                        {isLastPage ? "Begin Gently" : "Continue"}
                    </ThemedText>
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
        paddingTop: 60, // approximate status bar height
        paddingHorizontal: 24,
        alignItems: 'flex-end',
        width: '100%',
    },
    skipText: {
        color: '#495057',
        fontSize: 16,
    },
    imageContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
    },
    contentContainer: {
        paddingHorizontal: 24,
        paddingBottom: 48,
        alignItems: 'center',
        width: '100%',
    },
    dotsContainer: {
        flexDirection: 'row',
        marginBottom: 32,
        gap: 8,
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#E9ECEF',
    },
    activeDot: {
        backgroundColor: '#9e85d6', // using the purple from the app
    },
    title: {
        textAlign: 'center',
        fontSize: 28,
        marginBottom: 16,
        fontWeight: '900', // Bold
        color: '#495057',
    },
    subtitle: {
        textAlign: 'center',
        color: '#6C757D',
        fontSize: 16,
        lineHeight: 24,
        marginBottom: 40,
        fontWeight: '500',
    },
    button: {
        backgroundColor: '#9e85d6', // The purple shade
        width: '100%',
        paddingVertical: 16,
        borderRadius: 30, // fully rounded button
        alignItems: 'center',
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 18,
        fontWeight: '600',
    }
});
