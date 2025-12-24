import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const getStatusConfig = (status) => {
    switch (status) {
        case 'Open':
            return { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)', icon: '🔴' };
        case 'In Progress':
            return { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)', icon: '🟡' };
        case 'Resolved':
            return { color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)', icon: '🟢' };
        default:
            return { color: '#6b7280', bg: 'rgba(107, 114, 128, 0.15)', icon: '⚪' };
    }
};

const getCategoryConfig = (category) => {
    switch (category) {
        case 'Electrical':
            return { icon: '⚡', color: '#fbbf24' };
        case 'Water':
            return { icon: '💧', color: '#3b82f6' };
        case 'Internet':
            return { icon: '📶', color: '#8b5cf6' };
        case 'Infrastructure':
            return { icon: '🏗️', color: '#f97316' };
        default:
            return { icon: '📋', color: '#6b7280' };
    }
};

export default function IssueCard({ issue, onPress }) {
    const statusConfig = getStatusConfig(issue.status);
    const categoryConfig = getCategoryConfig(issue.category);

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress}
            activeOpacity={0.7}
        >
            {/* Accent Bar */}
            <View style={[styles.accentBar, { backgroundColor: statusConfig.color }]} />

            <View style={styles.content}>
                {/* Header Row */}
                <View style={styles.header}>
                    <View style={[styles.categoryTag, { backgroundColor: 'rgba(255,255,255,0.08)' }]}>
                        <Text style={styles.categoryIcon}>{categoryConfig.icon}</Text>
                        <Text style={[styles.categoryText, { color: categoryConfig.color }]}>
                            {issue.category}
                        </Text>
                    </View>
                    <View style={[styles.statusBadge, { backgroundColor: statusConfig.bg }]}>
                        <Text style={styles.statusIcon}>{statusConfig.icon}</Text>
                        <Text style={[styles.statusText, { color: statusConfig.color }]}>
                            {issue.status}
                        </Text>
                    </View>
                </View>

                {/* Title */}
                <Text style={styles.title} numberOfLines={2}>
                    {issue.title}
                </Text>

                {/* Description */}
                <Text style={styles.description} numberOfLines={2}>
                    {issue.description}
                </Text>

                {/* Footer */}
                <View style={styles.footer}>
                    <View style={styles.dateContainer}>
                        <Text style={styles.dateIcon}>📅</Text>
                        <Text style={styles.date}>
                            {new Date(issue.createdAt).toLocaleDateString('en-US', {
                                month: 'short',
                                day: 'numeric',
                            })}
                        </Text>
                    </View>
                    {issue.remarks && (
                        <View style={styles.remarksIndicator}>
                            <Text style={styles.remarksIcon}>💬</Text>
                            <Text style={styles.remarksText}>Has remarks</Text>
                        </View>
                    )}
                    <Text style={styles.viewMore}>View →</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
        marginBottom: 16,
        flexDirection: 'row',
        overflow: 'hidden',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    accentBar: {
        width: 4,
    },
    content: {
        flex: 1,
        padding: 18,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 14,
    },
    categoryTag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    categoryIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    categoryText: {
        fontSize: 12,
        fontWeight: '600',
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
    },
    statusIcon: {
        fontSize: 8,
        marginRight: 6,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    title: {
        fontSize: 17,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 8,
        lineHeight: 24,
    },
    description: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.5)',
        lineHeight: 21,
        marginBottom: 14,
    },
    footer: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingTop: 14,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.08)',
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dateIcon: {
        fontSize: 12,
        marginRight: 6,
    },
    date: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.4)',
    },
    remarksIndicator: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 16,
    },
    remarksIcon: {
        fontSize: 12,
        marginRight: 4,
    },
    remarksText: {
        fontSize: 12,
        color: '#6366f1',
    },
    viewMore: {
        marginLeft: 'auto',
        fontSize: 13,
        color: '#6366f1',
        fontWeight: '600',
    },
});
