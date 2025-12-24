import React, { useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    RefreshControl,
    ActivityIndicator,
    Animated,
    Dimensions,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useIssues } from '../../context/IssueContext';
import IssueCard from '../../components/IssueCard';
import StatsCard from '../../components/StatsCard';

const { width } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
    const { user, logout } = useAuth();
    const { issues, stats, isLoading, fetchMyIssues, fetchStats } = useIssues();

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(20)).current;

    useEffect(() => {
        loadData();
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 600,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 500,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const loadData = async () => {
        await Promise.all([fetchMyIssues(), fetchStats()]);
    };

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    const renderHeader = () => (
        <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            {/* Hero Section */}
            <View style={styles.heroSection}>
                <View style={styles.heroBackground} />
                <View style={styles.heroCircle1} />
                <View style={styles.heroCircle2} />

                <View style={styles.heroContent}>
                    <View style={styles.welcomeRow}>
                        <View>
                            <Text style={styles.greeting}>{getGreeting()} 👋</Text>
                            <Text style={styles.userName}>{user?.name || 'Student'}</Text>
                        </View>
                        <TouchableOpacity style={styles.logoutButton} onPress={logout}>
                            <Text style={styles.logoutIcon}>🚪</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {/* Stats */}
            <View style={styles.statsWrapper}>
                <StatsCard stats={stats} />
            </View>

            {/* Quick Action */}
            <View style={styles.actionSection}>
                <TouchableOpacity
                    style={styles.createButton}
                    onPress={() => navigation.navigate('CreateIssue')}
                    activeOpacity={0.85}
                >
                    <View style={styles.createButtonGlow} />
                    <View style={styles.createButtonContent}>
                        <View style={styles.createIconContainer}>
                            <Text style={styles.createIcon}>➕</Text>
                        </View>
                        <View style={styles.createTextContainer}>
                            <Text style={styles.createButtonTitle}>Report New Issue</Text>
                            <Text style={styles.createButtonSubtitle}>Help improve your campus</Text>
                        </View>
                        <Text style={styles.createArrow}>→</Text>
                    </View>
                </TouchableOpacity>
            </View>

            {/* Section Header */}
            <View style={styles.sectionHeader}>
                <View>
                    <Text style={styles.sectionTitle}>Recent Issues</Text>
                    <Text style={styles.sectionSubtitle}>Your latest reports</Text>
                </View>
                <TouchableOpacity
                    style={styles.viewAllButton}
                    onPress={() => navigation.navigate('MyIssues')}
                >
                    <Text style={styles.viewAllText}>View All</Text>
                    <Text style={styles.viewAllArrow}>→</Text>
                </TouchableOpacity>
            </View>
        </Animated.View>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
                <Text style={styles.emptyIcon}>📋</Text>
            </View>
            <Text style={styles.emptyTitle}>No Issues Yet</Text>
            <Text style={styles.emptyText}>
                Report your first campus issue and we'll help get it resolved!
            </Text>
            <TouchableOpacity
                style={styles.emptyButton}
                onPress={() => navigation.navigate('CreateIssue')}
                activeOpacity={0.8}
            >
                <Text style={styles.emptyButtonText}>Report an Issue</Text>
            </TouchableOpacity>
        </View>
    );

    if (isLoading && issues.length === 0) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#6366f1" />
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={issues.slice(0, 5)}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.cardContainer}>
                        <IssueCard
                            issue={item}
                            onPress={() => navigation.navigate('IssueDetail', { issueId: item.id })}
                        />
                    </View>
                )}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={renderEmptyState}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl
                        refreshing={isLoading}
                        onRefresh={loadData}
                        tintColor="#6366f1"
                        colors={['#6366f1']}
                    />
                }
                showsVerticalScrollIndicator={false}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0f23',
    },
    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#0f0f23',
    },
    loadingText: {
        color: 'rgba(255,255,255,0.5)',
        marginTop: 12,
        fontSize: 14,
    },
    listContent: {
        paddingBottom: 100,
    },
    heroSection: {
        paddingTop: 60,
        paddingBottom: 30,
        paddingHorizontal: 20,
        overflow: 'hidden',
    },
    heroBackground: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#1a1a3e',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    heroCircle1: {
        position: 'absolute',
        top: -30,
        right: -30,
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
    },
    heroCircle2: {
        position: 'absolute',
        bottom: 0,
        left: -40,
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
    },
    heroContent: {
        position: 'relative',
        zIndex: 1,
    },
    welcomeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    greeting: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.7)',
        marginBottom: 4,
    },
    userName: {
        fontSize: 28,
        fontWeight: '800',
        color: '#ffffff',
        letterSpacing: -0.5,
    },
    logoutButton: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.1)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    logoutIcon: {
        fontSize: 20,
    },
    statsWrapper: {
        marginTop: -20,
    },
    actionSection: {
        paddingHorizontal: 16,
        marginBottom: 24,
    },
    createButton: {
        borderRadius: 20,
        overflow: 'hidden',
        position: 'relative',
    },
    createButtonGlow: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#10b981',
    },
    createButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 18,
    },
    createIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 14,
    },
    createIcon: {
        fontSize: 22,
    },
    createTextContainer: {
        flex: 1,
    },
    createButtonTitle: {
        color: '#ffffff',
        fontSize: 17,
        fontWeight: '700',
        marginBottom: 2,
    },
    createButtonSubtitle: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 13,
    },
    createArrow: {
        color: '#ffffff',
        fontSize: 24,
        fontWeight: '300',
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#ffffff',
    },
    sectionSubtitle: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.4)',
        marginTop: 2,
    },
    viewAllButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    viewAllText: {
        fontSize: 13,
        color: '#a5b4fc',
        fontWeight: '600',
        marginRight: 4,
    },
    viewAllArrow: {
        color: '#a5b4fc',
        fontSize: 14,
    },
    cardContainer: {
        paddingHorizontal: 16,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 50,
        paddingHorizontal: 40,
    },
    emptyIconContainer: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: 'rgba(99, 102, 241, 0.15)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 20,
    },
    emptyIcon: {
        fontSize: 36,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 8,
    },
    emptyText: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.5)',
        textAlign: 'center',
        marginBottom: 24,
        lineHeight: 22,
    },
    emptyButton: {
        backgroundColor: '#6366f1',
        paddingHorizontal: 28,
        paddingVertical: 14,
        borderRadius: 14,
    },
    emptyButtonText: {
        color: '#ffffff',
        fontWeight: '600',
        fontSize: 15,
    },
});
