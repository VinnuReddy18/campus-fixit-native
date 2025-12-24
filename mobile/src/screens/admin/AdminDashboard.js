import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    RefreshControl,
    ActivityIndicator,
} from 'react-native';
import { useAuth } from '../../context/AuthContext';
import { useIssues } from '../../context/IssueContext';
import IssueCard from '../../components/IssueCard';
import StatsCard from '../../components/StatsCard';
import FilterBar from '../../components/FilterBar';

export default function AdminDashboard({ navigation }) {
    const { user, logout } = useAuth();
    const { issues, stats, isLoading, fetchAllIssues, fetchStats, filters, setFilters } = useIssues();
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        loadData();
    }, [filters]);

    const loadData = async () => {
        await Promise.all([fetchAllIssues(filters), fetchStats()]);
    };

    const handleRefresh = async () => {
        setRefreshing(true);
        await loadData();
        setRefreshing(false);
    };

    const renderHeader = () => (
        <View>
            {/* Hero Section */}
            <View style={styles.heroSection}>
                <View style={styles.heroBg} />
                <View style={styles.heroCircle1} />
                <View style={styles.heroCircle2} />

                <View style={styles.heroContent}>
                    <View style={styles.welcomeRow}>
                        <View>
                            <Text style={styles.greeting}>Admin Dashboard 🛠️</Text>
                            <Text style={styles.userName}>{user?.name || 'Admin'}</Text>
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

            {/* Filter Bar */}
            <FilterBar
                selectedCategory={filters.category}
                selectedStatus={filters.status}
                onCategoryChange={(category) => setFilters({ category })}
                onStatusChange={(status) => setFilters({ status })}
            />

            {/* Section Header */}
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>All Issues</Text>
                <View style={styles.countBadge}>
                    <Text style={styles.countText}>{issues.length}</Text>
                </View>
            </View>
        </View>
    );

    const renderEmptyState = () => (
        <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
                <Text style={styles.emptyIcon}>✨</Text>
            </View>
            <Text style={styles.emptyTitle}>No Issues Found</Text>
            <Text style={styles.emptyText}>
                {filters.category || filters.status
                    ? 'Try adjusting your filters'
                    : 'No issues have been reported yet'}
            </Text>
        </View>
    );

    if (isLoading && issues.length === 0) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#8b5cf6" />
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <FlatList
                data={issues}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.cardContainer}>
                        <IssueCard
                            issue={item}
                            onPress={() => navigation.navigate('ManageIssue', { issueId: item.id })}
                        />
                        {item.user && (
                            <Text style={styles.reportedBy}>
                                👤 {item.user.name}
                            </Text>
                        )}
                    </View>
                )}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={renderEmptyState}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
                        tintColor="#8b5cf6"
                        colors={['#8b5cf6']}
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
    heroBg: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#2d1b4e',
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
        backgroundColor: 'rgba(139, 92, 246, 0.25)',
    },
    heroCircle2: {
        position: 'absolute',
        bottom: 0,
        left: -40,
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: 'rgba(167, 139, 250, 0.15)',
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
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 16,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#ffffff',
        marginRight: 10,
    },
    countBadge: {
        backgroundColor: 'rgba(139, 92, 246, 0.2)',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    countText: {
        color: '#c4b5fd',
        fontSize: 13,
        fontWeight: '600',
    },
    cardContainer: {
        paddingHorizontal: 16,
    },
    reportedBy: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.5)',
        marginTop: -10,
        marginBottom: 10,
        marginLeft: 8,
    },
    emptyState: {
        alignItems: 'center',
        paddingVertical: 60,
        paddingHorizontal: 40,
    },
    emptyIconContainer: {
        width: 80,
        height: 80,
        borderRadius: 24,
        backgroundColor: 'rgba(139, 92, 246, 0.15)',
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
        lineHeight: 22,
    },
});
