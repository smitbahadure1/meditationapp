import { Tabs } from 'expo-router';
import React from 'react';
import { View, StyleSheet, TouchableOpacity, Platform } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';
import { ThemedText } from '@/components/themed-text';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  // We filter out routes we don't want to show or handle specific rendering
  const routes = state.routes;

  return (
    <View style={[styles.tabBarWrapper, { paddingBottom: Math.max(insets.bottom, 16) }]}>

      {/* Main glassmorphic container */}
      <View style={styles.glassContainer}>
        {/* Fallback to semi-transparent white if not using BlurView on Android due to performance, but here we'll use BlurView for both */}
        <BlurView intensity={80} tint="light" style={styles.blurView}>
          <View style={styles.tabItemsContainer}>
            {routes.map((route, index) => {
              const { options } = descriptors[route.key];
              const label =
                options.tabBarLabel !== undefined
                  ? options.tabBarLabel
                  : options.title !== undefined
                    ? options.title
                    : route.name;

              const isFocused = state.index === index;

              const onPress = () => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });

                if (!isFocused && !event.defaultPrevented) {
                  navigation.navigate(route.name, route.params);
                }
              };

              let iconName = '';
              if (route.name === 'index') iconName = 'home-outline';
              if (route.name === 'discover') iconName = 'magnify';
              if (route.name === 'progress') iconName = 'chart-line';
              if (route.name === 'profile') iconName = 'account-outline';

              if (route.name === 'explore') return null; // hide explore if it still exists

              return (
                <TouchableOpacity
                  key={route.key}
                  accessibilityRole="button"
                  accessibilityState={isFocused ? { selected: true } : {}}
                  accessibilityLabel={options.tabBarAccessibilityLabel}
                  testID={options.tabBarTestID}
                  onPress={onPress}
                  style={styles.tabItem}
                >
                  {isFocused ? (
                    <View style={styles.activeTabIndicator}>
                      <MaterialCommunityIcons name={iconName.replace('-outline', '') as any} size={24} color="#ffffff" />
                      <ThemedText style={styles.activeTabText}>{label as string}</ThemedText>
                    </View>
                  ) : (
                    <View style={styles.inactiveTab}>
                      <MaterialCommunityIcons name={iconName as any} size={24} color="#6C757D" />
                      <ThemedText style={styles.inactiveTabText}>{label as string}</ThemedText>
                    </View>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        </BlurView>
      </View>

      {/* Floating Action Button (Butterfly / leaf logo equivalent) */}
      <TouchableOpacity style={styles.fab}>
        <MaterialCommunityIcons name="flower-tulip-outline" size={30} color="#ffffff" style={{ transform: [{ rotate: '45deg' }] }} />
      </TouchableOpacity>

    </View>
  );
}

export default function TabLayout() {
  return (
    <Tabs
      tabBar={(props) => <CustomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
        }}
      />
      <Tabs.Screen
        name="discover"
        options={{
          title: 'Discover',
        }}
      />
      <Tabs.Screen
        name="progress"
        options={{
          title: 'Progress',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
        }}
      />
      {/* Ensure explore is loaded so previous imports aren't broken, but hide it in custom tab bar */}
      <Tabs.Screen
        name="explore"
        options={{
          title: 'Explore',
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  tabBarWrapper: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  glassContainer: {
    width: '100%',
    height: 72,
    borderRadius: 36, // fully rounded pill shape
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.4)', // fallback
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.8)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 5,
  },
  blurView: {
    flex: 1,
  },
  tabItemsContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
  },
  tabItem: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabIndicator: {
    backgroundColor: '#9e85d6', // Numa purple
    borderRadius: 28,
    height: 56,
    width: '100%',
    maxWidth: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabText: {
    color: '#ffffff',
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  inactiveTab: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveTabText: {
    color: '#6C757D',
    fontSize: 10,
    fontWeight: '500',
    marginTop: 4,
  },
  fab: {
    position: 'absolute',
    right: 30, // Hovering slightly inset from the right
    top: -24,  // Escaping the glass container
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#A892DF', // Light purple
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#866baf',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    // Optional subtle gradient effect handling via border
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
  },
});
