import { View, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { StatusBar } from 'expo-status-bar';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useState } from 'react';

export default function ProfileScreen() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const [notificationsEnabled, setNotificationsEnabled] = useState(true);

    const handleSignOut = () => {
        Alert.alert(
            "Sign Out",
            "Are you sure you want to log out of NUMA?",
            [
                { text: "Cancel", style: "cancel" },
                {
                    text: "Sign Out",
                    style: "destructive",
                    onPress: () => {
                        // Move back to onboarding/login
                        router.replace('/');
                    }
                }
            ]
        );
    };

    const handlePress = (menuItem: string) => {
        Alert.alert(menuItem, 'This section is coming soon.');
    };

    return (
        <View style={styles.container}>
            <StatusBar style="dark" />

            <ScrollView
                contentContainerStyle={[styles.scrollContent, { paddingTop: Math.max(insets.top, 20) }]}
                showsVerticalScrollIndicator={false}
            >
                {/* Header Title */}
                <View style={styles.header}>
                    <ThemedText style={styles.headerTitle}>Profile</ThemedText>
                </View>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.avatarContainer}>
                        <View style={styles.avatarFallback}>
                            <ThemedText style={styles.avatarText}>O</ThemedText>
                        </View>
                        <TouchableOpacity style={styles.editAvatarButton}>
                            <Feather name="camera" size={14} color="#ffffff" />
                        </TouchableOpacity>
                    </View>

                    <ThemedText style={styles.userName}>Onyinye</ThemedText>
                    <ThemedText style={styles.userEmail}>miracleorji26@gmail.com</ThemedText>

                    <TouchableOpacity style={styles.premiumBadge}>
                        <Feather name="star" size={14} color="#FFA94D" style={{ marginRight: 6 }} />
                        <ThemedText style={styles.premiumText}>Numa Premium</ThemedText>
                    </TouchableOpacity>
                </View>

                {/* Settings Menus */}
                <ThemedText style={styles.sectionTitle}>Account Settings</ThemedText>

                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} onPress={() => handlePress('Personal Info')}>
                        <View style={styles.menuLeft}>
                            <View style={[styles.menuIcon, { backgroundColor: '#F8F9FA' }]}>
                                <Feather name="user" size={20} color="#495057" />
                            </View>
                            <ThemedText style={styles.menuText}>Personal Info</ThemedText>
                        </View>
                        <Feather name="chevron-right" size={20} color="#ADB5BD" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <View style={styles.menuItem}>
                        <View style={styles.menuLeft}>
                            <View style={[styles.menuIcon, { backgroundColor: '#F8F9FA' }]}>
                                <Feather name="bell" size={20} color="#495057" />
                            </View>
                            <ThemedText style={styles.menuText}>Notifications</ThemedText>
                        </View>
                        {/* Custom visual toggle */}
                        <TouchableOpacity
                            style={[styles.toggleBase, notificationsEnabled && styles.toggleActive]}
                            onPress={() => setNotificationsEnabled(!notificationsEnabled)}
                            activeOpacity={0.8}
                        >
                            <View style={[styles.toggleThumb, notificationsEnabled && styles.toggleThumbActive]} />
                        </TouchableOpacity>
                    </View>
                </View>

                <ThemedText style={styles.sectionTitle}>Support & About</ThemedText>

                <View style={styles.menuGroup}>
                    <TouchableOpacity style={styles.menuItem} onPress={() => handlePress('Help Center')}>
                        <View style={styles.menuLeft}>
                            <View style={[styles.menuIcon, { backgroundColor: '#EAE2FB' }]}>
                                <Feather name="help-circle" size={20} color="#9e85d6" />
                            </View>
                            <ThemedText style={styles.menuText}>Help Center</ThemedText>
                        </View>
                        <Feather name="chevron-right" size={20} color="#ADB5BD" />
                    </TouchableOpacity>

                    <View style={styles.divider} />

                    <TouchableOpacity style={styles.menuItem} onPress={() => handlePress('Privacy Policy')}>
                        <View style={styles.menuLeft}>
                            <View style={[styles.menuIcon, { backgroundColor: '#F8F9FA' }]}>
                                <Feather name="shield" size={20} color="#495057" />
                            </View>
                            <ThemedText style={styles.menuText}>Privacy Policy</ThemedText>
                        </View>
                        <Feather name="chevron-right" size={20} color="#ADB5BD" />
                    </TouchableOpacity>
                </View>

                {/* Log Out */}
                <TouchableOpacity style={styles.logoutButton} onPress={handleSignOut}>
                    <Feather name="log-out" size={20} color="#FA5252" style={{ marginRight: 8 }} />
                    <ThemedText style={styles.logoutText}>Sign Out</ThemedText>
                </TouchableOpacity>

                <ThemedText style={styles.versionText}>Numa v1.0.0</ThemedText>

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
    profileCard: {
        alignItems: 'center',
        backgroundColor: '#ffffff',
        borderRadius: 20,
        paddingVertical: 32,
        paddingHorizontal: 24,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#F1F3F5',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.04,
        shadowRadius: 12,
        elevation: 2,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 16,
    },
    avatarFallback: {
        width: 88,
        height: 88,
        borderRadius: 44,
        backgroundColor: '#EAE2FB', // Soft purple
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: 36,
        fontWeight: '800',
        color: '#9e85d6',
    },
    editAvatarButton: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        backgroundColor: '#343A40',
        width: 28,
        height: 28,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
        borderColor: '#ffffff',
    },
    userName: {
        fontSize: 22,
        fontWeight: '800',
        color: '#343A40',
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
        color: '#868E96',
        fontWeight: '500',
        marginBottom: 16,
    },
    premiumBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFF4E6', // Light Orange
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderRadius: 20,
    },
    premiumText: {
        color: '#E67700',
        fontSize: 13,
        fontWeight: '700',
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#343A40',
        marginBottom: 16,
        marginLeft: 4,
    },
    menuGroup: {
        backgroundColor: '#ffffff',
        borderRadius: 20,
        paddingHorizontal: 20,
        marginBottom: 32,
        borderWidth: 1,
        borderColor: '#F1F3F5',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 16,
    },
    menuLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    menuIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    menuText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#495057',
    },
    divider: {
        height: 1,
        backgroundColor: '#F1F3F5',
    },
    toggleBase: {
        width: 50,
        height: 30,
        borderRadius: 15,
        backgroundColor: '#E9ECEF',
        justifyContent: 'center',
        paddingHorizontal: 2,
    },
    toggleActive: {
        backgroundColor: '#9e85d6',
    },
    toggleThumb: {
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: '#ffffff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    toggleThumbActive: {
        transform: [{ translateX: 20 }],
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        backgroundColor: '#FFF5F5',
        borderRadius: 16,
        marginBottom: 24,
    },
    logoutText: {
        color: '#FA5252',
        fontSize: 16,
        fontWeight: '700',
    },
    versionText: {
        textAlign: 'center',
        color: '#ADB5BD',
        fontSize: 12,
        fontWeight: '500',
    }
});
