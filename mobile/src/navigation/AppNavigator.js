import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text, View, StyleSheet } from 'react-native';

import { useAuth } from '../context/AuthContext';

// Auth Screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';

// Student Screens
import HomeScreen from '../screens/student/HomeScreen';
import CreateIssueScreen from '../screens/student/CreateIssueScreen';
import MyIssuesScreen from '../screens/student/MyIssuesScreen';
import IssueDetailScreen from '../screens/student/IssueDetailScreen';

// Admin Screens
import AdminDashboard from '../screens/admin/AdminDashboard';
import ManageIssueScreen from '../screens/admin/ManageIssueScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

// Dark Theme
const DarkTheme = {
    ...DefaultTheme,
    dark: true,
    colors: {
        ...DefaultTheme.colors,
        primary: '#6366f1',
        background: '#0f0f23',
        card: '#1a1a3e',
        text: '#ffffff',
        border: 'rgba(255,255,255,0.1)',
        notification: '#ef4444',
    },
};

// Custom Tab Bar Icon
const TabIcon = ({ icon, focused }) => (
    <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
        <Text style={styles.icon}>{icon}</Text>
    </View>
);

// Student Tab Navigator
function StudentTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.tabBar,
                tabBarLabelStyle: styles.tabLabel,
                tabBarActiveTintColor: '#a5b4fc',
                tabBarInactiveTintColor: 'rgba(255,255,255,0.4)',
                tabBarItemStyle: styles.tabItem,
            }}
        >
            <Tab.Screen
                name="Home"
                component={HomeScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="🏠" focused={focused} />
                    ),
                }}
            />
            <Tab.Screen
                name="Create"
                component={CreateIssueScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="➕" focused={focused} />
                    ),
                    tabBarLabel: 'New Issue',
                }}
            />
            <Tab.Screen
                name="MyIssues"
                component={MyIssuesScreen}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="📋" focused={focused} />
                    ),
                    tabBarLabel: 'My Issues',
                }}
            />
        </Tab.Navigator>
    );
}

// Admin Tab Navigator
function AdminTabs() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarStyle: styles.adminTabBar,
                tabBarLabelStyle: styles.tabLabel,
                tabBarActiveTintColor: '#c4b5fd',
                tabBarInactiveTintColor: 'rgba(255,255,255,0.4)',
                tabBarItemStyle: styles.tabItem,
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={AdminDashboard}
                options={{
                    tabBarIcon: ({ focused }) => (
                        <TabIcon icon="🛠️" focused={focused} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

// Auth Navigator
function AuthNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: '#0f0f23' },
            }}
        >
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
        </Stack.Navigator>
    );
}

// Student Navigator
function StudentNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: '#0f0f23' },
            }}
        >
            <Stack.Screen name="StudentTabs" component={StudentTabs} />
            <Stack.Screen name="CreateIssue" component={CreateIssueScreen} />
            <Stack.Screen name="IssueDetail" component={IssueDetailScreen} />
        </Stack.Navigator>
    );
}

// Admin Navigator
function AdminNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: '#0f0f23' },
            }}
        >
            <Stack.Screen name="AdminTabs" component={AdminTabs} />
            <Stack.Screen name="ManageIssue" component={ManageIssueScreen} />
        </Stack.Navigator>
    );
}

// Main App Navigator
export default function AppNavigator() {
    const { isAuthenticated, isLoading, user } = useAuth();

    if (isLoading) {
        return (
            <View style={styles.loadingContainer}>
                <View style={styles.loadingContent}>
                    <Text style={styles.loadingLogo}>🔧</Text>
                    <Text style={styles.loadingTitle}>Campus FixIt</Text>
                    <Text style={styles.loadingSubtitle}>Loading...</Text>
                </View>
            </View>
        );
    }

    return (
        <NavigationContainer theme={DarkTheme}>
            {!isAuthenticated ? (
                <AuthNavigator />
            ) : user?.role === 'admin' ? (
                <AdminNavigator />
            ) : (
                <StudentNavigator />
            )}
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: '#0f0f23',
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.08)',
        height: 80,
        paddingBottom: 20,
        paddingTop: 12,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        elevation: 0,
        shadowOpacity: 0,
    },
    adminTabBar: {
        backgroundColor: '#0f0f23',
        borderTopWidth: 1,
        borderTopColor: 'rgba(139, 92, 246, 0.2)',
        height: 80,
        paddingBottom: 20,
        paddingTop: 12,
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        elevation: 0,
        shadowOpacity: 0,
    },
    tabLabel: {
        fontSize: 11,
        fontWeight: '600',
        marginTop: 4,
    },
    tabItem: {
        paddingTop: 4,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'transparent',
    },
    iconContainerActive: {
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
    },
    icon: {
        fontSize: 22,
    },
    loadingContainer: {
        flex: 1,
        backgroundColor: '#0f0f23',
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingContent: {
        alignItems: 'center',
    },
    loadingLogo: {
        fontSize: 64,
        marginBottom: 16,
    },
    loadingTitle: {
        fontSize: 28,
        fontWeight: '800',
        color: '#ffffff',
        marginBottom: 8,
        letterSpacing: -0.5,
    },
    loadingSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.5)',
    },
});
