import { View, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NameScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [name, setName] = useState('');
    const [isFocused, setIsFocused] = useState(false);

    const handleNext = () => {
        if (name.trim()) {
            // @ts-ignore
            router.push('/(tabs)');
        }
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
            </View>

            <View style={styles.contentContainer}>

                {/* Title */}
                <ThemedText type="title" style={styles.title}>
                    What Should <ThemedText type="title" style={styles.titleHighlight}>NUMA</ThemedText> Call You?
                </ThemedText>

                {/* Subtitle */}
                <ThemedText style={styles.subtitleText}>
                    You can use your real name or a nickname.
                </ThemedText>

                {/* Name Input */}
                <View style={styles.inputGroup}>
                    <ThemedText style={styles.inputLabel}>Name</ThemedText>
                    <View style={[
                        styles.inputWrapper,
                        isFocused && styles.inputWrapperFocused
                    ]}>
                        <TextInput
                            style={styles.input}
                            value={name}
                            onChangeText={setName}
                            autoFocus={false}
                            onFocus={() => setIsFocused(true)}
                            onBlur={() => setIsFocused(false)}
                            autoCapitalize="words"
                            autoCorrect={false}
                        />
                    </View>
                </View>

                {/* Next Button */}
                <TouchableOpacity
                    style={[styles.button, !name.trim() && styles.buttonDisabled]}
                    onPress={handleNext}
                    disabled={!name.trim()}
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
    contentContainer: {
        paddingHorizontal: 24,
    },
    title: {
        fontSize: 26,
        fontWeight: '800',
        color: '#343A40',
        marginBottom: 8,
    },
    titleHighlight: {
        fontSize: 26,
        fontWeight: '800',
        color: '#9e85d6',
        textTransform: 'uppercase',
    },
    subtitleText: {
        color: '#868E96',
        fontSize: 16,
        marginBottom: 32,
    },
    inputGroup: {
        marginBottom: 32,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '700',
        color: '#343A40',
        marginBottom: 8,
    },
    inputWrapper: {
        backgroundColor: '#ffffff', // using white fill to see border clearly
        borderWidth: 1.5,
        borderColor: '#E9ECEF',
        borderRadius: 12,
        height: 56,
        paddingHorizontal: 16,
        justifyContent: 'center',
    },
    inputWrapperFocused: {
        borderColor: '#6AD5B1', // Matching the teal/green border shown in the picture for "valid" focus
    },
    input: {
        height: '100%',
        fontSize: 16,
        color: '#212529',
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
