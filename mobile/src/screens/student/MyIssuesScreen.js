import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    RefreshControl,
    ActivityIndicator,
    Dimensions,
} from 'react-native';
import { useIssues } from '../../context/IssueContext';
import IssueCard from '../../components/IssueCard';
import FilterBar from '../../components/FilterBar';

const { height } = Dimensions.get('window');

export default function MyIssuesScreen({ navigation }) {
    const { issues, isLoading, fetchMyIssues, filters, setFilters } = useIssues();
    const [refreshing, setRefreshing] = useState(false);

    useEffect(() => {
        fetchMyIssues(filters);
    }, [filters]);

    const handleRefresh = async () => {
        setRefreshing(true);
        await fetchMyIssues(filters);
        setRefreshing(false);
    };

    const renderEmptyState = () => (
        <View style={styles.emptyState}>
            <View style={styles.emptyIconContainer}>
                <Text style={styles.emptyIcon}>🔍</Text>
            </View>
            <Text style={styles.emptyTitle}>No Issues Found</Text>
            <Text style={styles.emptyText}>
                {filters.category || filters.status
                    ? 'Try adjusting your filters to see more results'
                    : 'You haven\'t reported any issues yet'}
            </Text>
        </View>
    );

    if (isLoading && issues.length === 0) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#6366f1" />
                <Text style={styles.loadingText}>Loading issues...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerBg} />
                <View style={styles.headerCircle} />
                <View style={styles.headerContent}>
                    <Text style={styles.headerTitle}>My Issues</Text>
                    <Text style={styles.headerSubtitle}>
                        {issues.length} issue{issues.length !== 1 ? 's' : ''} reported
                    </Text>
                </View>
            </View>

            {/* Filters */}
            <FilterBar
                selectedCategory={filters.category}
                selectedStatus={filters.status}
                onCategoryChange={(category) => setFilters({ category })}
                onStatusChange={(status) => setFilters({ status })}
            />

            {/* Issues List */}
            <FlatList
                data={issues}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <View style={styles.cardContainer}>
                        <IssueCard
                            issue={item}
                            onPress={() => navigation.navigate('IssueDetail', { issueId: item.id })}
                        />
                    </View>
                )}
                ListEmptyComponent={renderEmptyState}
                contentContainerStyle={styles.listContent}
                refreshControl={
                    <RefreshControl
                        refreshing={refreshing}
                        onRefresh={handleRefresh}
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
    header: {
        paddingTop: 60,
        paddingBottom: 24,
        paddingHorizontal: 20,
        overflow: 'hidden',
    },
    headerBg: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#1a1a3e',
    },
    headerCircle: {
        position: 'absolute',
        top: -20,
        right: -40,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
    },
    headerContent: {
        position: 'relative',
        zIndex: 1,
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#ffffff',
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
    },
    listContent: {
        paddingVertical: 16,
        paddingBottom: 100,
    },
    cardContainer: {
        paddingHorizontal: 16,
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
        lineHeight: 22,
    },
});
