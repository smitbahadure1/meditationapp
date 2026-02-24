import { View, StyleSheet, TouchableOpacity, TextInput, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { Feather, AntDesign } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function SignupScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Simple state to simulate focus for the confirm password exact match highlighting
    const [isConfirmFocused, setIsConfirmFocused] = useState(false);

    const handleCreateAccount = () => {
        // Here you would add real authentication logic
        // For now, we move to the name screen
        // @ts-ignore
        router.push('/name');
    };

    const handleBack = () => {
        router.back();
    };

    const handleSignIn = () => {
        // Example: navigate to sign in screen
        // router.push('/signin');
    };

    return (
        <KeyboardAvoidingView
            style={{ flex: 1, backgroundColor: '#ffffff' }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
            <StatusBar style="dark" />

            <ScrollView
                contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
            >
                {/* Header Container */}
                <View style={[styles.headerContainer, { paddingTop: Math.max(insets.top, 20) }]}>
                    <TouchableOpacity onPress={handleBack} style={styles.backButton}>
                        <Feather name="chevron-left" size={24} color="#495057" />
                    </TouchableOpacity>
                </View>

                <View style={styles.contentContainer}>

                    {/* Title */}
                    <ThemedText type="title" style={styles.title}>
                        Create a <ThemedText type="title" style={styles.titleHighlight}>Numa</ThemedText> Account
                    </ThemedText>

                    {/* Subtitle / Sign in Link */}
                    <View style={styles.subtitleContainer}>
                        <ThemedText style={styles.subtitleText}>Already have an account? </ThemedText>
                        <TouchableOpacity onPress={handleSignIn}>
                            <ThemedText style={styles.linkText}>Sign In</ThemedText>
                        </TouchableOpacity>
                    </View>

                    {/* Email Input */}
                    <View style={styles.inputGroup}>
                        <ThemedText style={styles.inputLabel}>Email</ThemedText>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="miracleorji26@gmail.com"
                                placeholderTextColor="#ADB5BD"
                                value={email}
                                onChangeText={setEmail}
                                keyboardType="email-address"
                                autoCapitalize="none"
                            />
                        </View>
                    </View>

                    {/* Password Input */}
                    <View style={styles.inputGroup}>
                        <ThemedText style={styles.inputLabel}>Password</ThemedText>
                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.input}
                                placeholder="Odumeje25,"
                                placeholderTextColor="#ADB5BD"
                                value={password}
                                onChangeText={setPassword}
                                secureTextEntry={!showPassword}
                            />
                            <TouchableOpacity
                                onPress={() => setShowPassword(!showPassword)}
                                style={styles.eyeIconContainer}
                            >
                                <Feather name={showPassword ? "eye" : "eye-off"} size={20} color="#ADB5BD" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Confirm Password Input */}
                    <View style={styles.inputGroup}>
                        <ThemedText style={styles.inputLabel}>Confirm Password</ThemedText>
                        <View style={[
                            styles.inputWrapper,
                            isConfirmFocused && styles.inputWrapperFocused
                        ]}>
                            <TextInput
                                style={styles.input}
                                placeholder="Enter your password"
                                placeholderTextColor="#ADB5BD"
                                value={confirmPassword}
                                onChangeText={setConfirmPassword}
                                secureTextEntry={!showConfirmPassword}
                                onFocus={() => setIsConfirmFocused(true)}
                                onBlur={() => setIsConfirmFocused(false)}
                            />
                            <TouchableOpacity
                                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                                style={styles.eyeIconContainer}
                            >
                                <Feather name={showConfirmPassword ? "eye" : "eye-off"} size={20} color="#ADB5BD" />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Submit Button */}
                    <TouchableOpacity
                        style={styles.button}
                        onPress={handleCreateAccount}
                    >
                        <ThemedText style={styles.buttonText}>Create Account</ThemedText>
                    </TouchableOpacity>

                    {/* Divider */}
                    <View style={styles.dividerContainer}>
                        <View style={styles.dividerLine} />
                        <ThemedText style={styles.dividerText}>Or sign up with</ThemedText>
                        <View style={styles.dividerLine} />
                    </View>

                    {/* Social Buttons */}
                    <View style={styles.socialButtonsContainer}>
                        <TouchableOpacity style={styles.socialButton}>
                            {/* Simple simulated Google 'G' icon with colors if possible, using AntDesign for minimal look */}
                            <AntDesign name="google" size={20} color="#DB4437" />
                            <ThemedText style={styles.socialButtonText}>Continue with Google</ThemedText>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.socialButton}>
                            <AntDesign name="apple" size={22} color="#000000" />
                            <ThemedText style={styles.socialButtonText}>Continue with Apple</ThemedText>
                        </TouchableOpacity>
                    </View>

                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

const styles = StyleSheet.create({
    headerContainer: {
        paddingHorizontal: 24,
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
        marginTop: 10,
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
    },
    subtitleContainer: {
        flexDirection: 'row',
        marginBottom: 32,
    },
    subtitleText: {
        color: '#6C757D',
        fontSize: 14,
    },
    linkText: {
        color: '#9e85d6',
        fontSize: 14,
        fontWeight: '600',
    },
    inputGroup: {
        marginBottom: 20,
    },
    inputLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#495057',
        marginBottom: 8,
    },
    inputWrapper: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        borderWidth: 1,
        borderColor: 'transparent',
        borderRadius: 12,
        height: 56,
        paddingHorizontal: 16,
    },
    inputWrapperFocused: {
        backgroundColor: '#F6F8F9', // light background
        borderColor: '#6AD5B1', // matching the green border shown in the picture for "valid" focus
        borderWidth: 1.5,
    },
    input: {
        flex: 1,
        height: '100%',
        fontSize: 15,
        color: '#212529',
    },
    eyeIconContainer: {
        paddingLeft: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    button: {
        backgroundColor: '#9e85d6',
        width: '100%',
        paddingVertical: 16,
        borderRadius: 30,
        alignItems: 'center',
        marginTop: 12,
        marginBottom: 30,
    },
    buttonText: {
        color: '#ffffff',
        fontSize: 16,
        fontWeight: '600',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
    },
    dividerLine: {
        flex: 1,
        height: 1,
        backgroundColor: '#E9ECEF',
    },
    dividerText: {
        color: '#868E96',
        paddingHorizontal: 12,
        fontSize: 13,
    },
    socialButtonsContainer: {
        gap: 16,
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 14,
        borderWidth: 1,
        borderColor: '#E9ECEF',
        borderRadius: 30,
        backgroundColor: '#ffffff',
    },
    socialButtonText: {
        color: '#343A40',
        fontSize: 15,
        fontWeight: '600',
        marginLeft: 12,
    }
});
