import React, { useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    Dimensions,
} from 'react-native';
import { useIssues } from '../../context/IssueContext';

const { width } = Dimensions.get('window');

const getStatusConfig = (status) => {
    switch (status) {
        case 'Open':
            return { color: '#ef4444', bg: '#ef4444', icon: '🔴' };
        case 'In Progress':
            return { color: '#f59e0b', bg: '#f59e0b', icon: '🟡' };
        case 'Resolved':
            return { color: '#10b981', bg: '#10b981', icon: '🟢' };
        default:
            return { color: '#6b7280', bg: '#6b7280', icon: '⚪' };
    }
};

const getCategoryConfig = (category) => {
    switch (category) {
        case 'Electrical': return { icon: '⚡', color: '#fbbf24' };
        case 'Water': return { icon: '💧', color: '#3b82f6' };
        case 'Internet': return { icon: '📶', color: '#8b5cf6' };
        case 'Infrastructure': return { icon: '🏗️', color: '#f97316' };
        default: return { icon: '📋', color: '#6b7280' };
    }
};

export default function IssueDetailScreen({ route, navigation }) {
    const { issueId } = route.params;
    const { currentIssue, isLoading, fetchIssueById } = useIssues();

    useEffect(() => {
        fetchIssueById(issueId);
    }, [issueId]);

    if (isLoading || !currentIssue) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#6366f1" />
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    }

    const statusConfig = getStatusConfig(currentIssue.status);
    const categoryConfig = getCategoryConfig(currentIssue.category);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={[styles.header, { backgroundColor: statusConfig.bg }]}>
                <View style={styles.headerCircle1} />
                <View style={styles.headerCircle2} />

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backButtonText}>← Back</Text>
                </TouchableOpacity>

                <View style={styles.statusContainer}>
                    <Text style={styles.statusIcon}>{statusConfig.icon}</Text>
                    <Text style={styles.statusLabel}>Status</Text>
                    <Text style={styles.statusValue}>{currentIssue.status}</Text>
                </View>
            </View>

            {/* Content */}
            <View style={styles.content}>
                {/* Title Card */}
                <View style={styles.card}>
                    <View style={styles.categoryRow}>
                        <View style={[styles.categoryTag, { backgroundColor: 'rgba(255,255,255,0.08)' }]}>
                            <Text style={styles.categoryIcon}>{categoryConfig.icon}</Text>
                            <Text style={[styles.categoryText, { color: categoryConfig.color }]}>
                                {currentIssue.category}
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.title}>{currentIssue.title}</Text>
                    <Text style={styles.date}>
                        📅 Reported on {new Date(currentIssue.createdAt).toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric',
                        })}
                    </Text>
                </View>

                {/* Description Card */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>📝 Description</Text>
                    <Text style={styles.description}>{currentIssue.description}</Text>
                </View>

                {/* Photo Card */}
                {currentIssue.photo && (
                    <View style={styles.card}>
                        <Text style={styles.sectionTitle}>📷 Attached Photo</Text>
                        <Image
                            source={{ uri: `http://192.168.1.9:5000${currentIssue.photo}` }}
                            style={styles.photo}
                            resizeMode="cover"
                        />
                    </View>
                )}

                {/* Remarks Card */}
                {currentIssue.remarks && (
                    <View style={styles.remarksCard}>
                        <Text style={styles.sectionTitle}>💬 Admin Remarks</Text>
                        <Text style={styles.remarks}>{currentIssue.remarks}</Text>
                    </View>
                )}

                {/* Timeline Card */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>📊 Timeline</Text>
                    <View style={styles.timeline}>
                        <View style={styles.timelineItem}>
                            <View style={[styles.timelineDot, { backgroundColor: '#10b981' }]} />
                            <View style={styles.timelineLine} />
                            <View style={styles.timelineContent}>
                                <Text style={styles.timelineTitle}>Issue Created</Text>
                                <Text style={styles.timelineDate}>
                                    {new Date(currentIssue.createdAt).toLocaleString()}
                                </Text>
                            </View>
                        </View>

                        {currentIssue.status !== 'Open' && (
                            <View style={styles.timelineItem}>
                                <View style={[styles.timelineDot, { backgroundColor: '#f59e0b' }]} />
                                <View style={styles.timelineLine} />
                                <View style={styles.timelineContent}>
                                    <Text style={styles.timelineTitle}>In Progress</Text>
                                    <Text style={styles.timelineDate}>Work has begun</Text>
                                </View>
                            </View>
                        )}

                        {currentIssue.status === 'Resolved' && (
                            <View style={styles.timelineItem}>
                                <View style={[styles.timelineDot, { backgroundColor: '#6366f1' }]} />
                                <View style={styles.timelineContent}>
                                    <Text style={styles.timelineTitle}>Resolved</Text>
                                    <Text style={styles.timelineDate}>
                                        {new Date(currentIssue.updatedAt).toLocaleString()}
                                    </Text>
                                </View>
                            </View>
                        )}
                    </View>
                </View>
            </View>
        </ScrollView>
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
        paddingTop: 50,
        paddingBottom: 40,
        paddingHorizontal: 20,
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
        overflow: 'hidden',
    },
    headerCircle1: {
        position: 'absolute',
        top: -30,
        right: -30,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(255,255,255,0.15)',
    },
    headerCircle2: {
        position: 'absolute',
        bottom: -20,
        left: -20,
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    backButton: {
        marginBottom: 24,
    },
    backButtonText: {
        color: 'rgba(255,255,255,0.8)',
        fontSize: 16,
        fontWeight: '500',
    },
    statusContainer: {
        alignItems: 'center',
    },
    statusIcon: {
        fontSize: 32,
        marginBottom: 8,
    },
    statusLabel: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 13,
        marginBottom: 4,
    },
    statusValue: {
        color: '#ffffff',
        fontSize: 28,
        fontWeight: '800',
    },
    content: {
        padding: 16,
        paddingBottom: 40,
        marginTop: -16,
    },
    card: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    categoryRow: {
        flexDirection: 'row',
        marginBottom: 12,
    },
    categoryTag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    categoryIcon: {
        fontSize: 16,
        marginRight: 8,
    },
    categoryText: {
        fontSize: 13,
        fontWeight: '600',
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 10,
        lineHeight: 30,
    },
    date: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.5)',
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 14,
    },
    description: {
        fontSize: 15,
        color: 'rgba(255,255,255,0.8)',
        lineHeight: 24,
    },
    photo: {
        width: '100%',
        height: 200,
        borderRadius: 14,
    },
    remarksCard: {
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(99, 102, 241, 0.3)',
    },
    remarks: {
        fontSize: 15,
        color: '#a5b4fc',
        lineHeight: 24,
        fontStyle: 'italic',
    },
    timeline: {
        marginTop: 4,
    },
    timelineItem: {
        flexDirection: 'row',
        marginBottom: 24,
    },
    timelineDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        marginTop: 4,
        marginRight: 14,
    },
    timelineLine: {
        position: 'absolute',
        left: 6,
        top: 20,
        width: 2,
        height: 30,
        backgroundColor: 'rgba(255,255,255,0.1)',
    },
    timelineContent: {
        flex: 1,
    },
    timelineTitle: {
        fontSize: 15,
        fontWeight: '600',
        color: '#ffffff',
        marginBottom: 4,
    },
    timelineDate: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.5)',
    },
});
