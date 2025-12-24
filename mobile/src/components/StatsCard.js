import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatsCard({ stats }) {
    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <View style={styles.statItem}>
                    <View style={[styles.iconContainer, { backgroundColor: 'rgba(99, 102, 241, 0.15)' }]}>
                        <Text style={styles.icon}>📊</Text>
                    </View>
                    <Text style={styles.statNumber}>{stats.total}</Text>
                    <Text style={styles.statLabel}>Total</Text>
                </View>

                <View style={styles.statItem}>
                    <View style={[styles.iconContainer, { backgroundColor: 'rgba(239, 68, 68, 0.15)' }]}>
                        <Text style={styles.icon}>🔴</Text>
                    </View>
                    <Text style={[styles.statNumber, { color: '#ef4444' }]}>{stats.open}</Text>
                    <Text style={styles.statLabel}>Open</Text>
                </View>

                <View style={styles.statItem}>
                    <View style={[styles.iconContainer, { backgroundColor: 'rgba(245, 158, 11, 0.15)' }]}>
                        <Text style={styles.icon}>🟡</Text>
                    </View>
                    <Text style={[styles.statNumber, { color: '#f59e0b' }]}>{stats.inProgress}</Text>
                    <Text style={styles.statLabel}>In Progress</Text>
                </View>

                <View style={styles.statItem}>
                    <View style={[styles.iconContainer, { backgroundColor: 'rgba(16, 185, 129, 0.15)' }]}>
                        <Text style={styles.icon}>🟢</Text>
                    </View>
                    <Text style={[styles.statNumber, { color: '#10b981' }]}>{stats.resolved}</Text>
                    <Text style={styles.statLabel}>Resolved</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 24,
        padding: 20,
        marginHorizontal: 16,
        marginVertical: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    statItem: {
        alignItems: 'center',
        flex: 1,
    },
    iconContainer: {
        width: 44,
        height: 44,
        borderRadius: 14,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 10,
    },
    icon: {
        fontSize: 18,
    },
    statNumber: {
        fontSize: 24,
        fontWeight: '800',
        color: '#ffffff',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.5)',
        fontWeight: '500',
        textAlign: 'center',
    },
});
