import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';

const categories = ['All', 'Electrical', 'Water', 'Internet', 'Infrastructure'];
const statuses = ['All', 'Open', 'In Progress', 'Resolved'];

const getCategoryIcon = (cat) => {
    switch (cat) {
        case 'All': return '📋';
        case 'Electrical': return '⚡';
        case 'Water': return '💧';
        case 'Internet': return '📶';
        case 'Infrastructure': return '🏗️';
        default: return '📋';
    }
};

export default function FilterBar({
    selectedCategory,
    selectedStatus,
    onCategoryChange,
    onStatusChange
}) {
    return (
        <View style={styles.container}>
            {/* Category Filter */}
            <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>CATEGORY</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterList}
                >
                    {categories.map((category) => {
                        const isActive = category === 'All' ? !selectedCategory : selectedCategory === category;
                        return (
                            <TouchableOpacity
                                key={category}
                                style={[styles.filterChip, isActive && styles.filterChipActive]}
                                onPress={() => onCategoryChange(category === 'All' ? '' : category)}
                                activeOpacity={0.7}
                            >
                                <Text style={styles.chipIcon}>{getCategoryIcon(category)}</Text>
                                <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                                    {category}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>

            {/* Status Filter */}
            <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>STATUS</Text>
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.filterList}
                >
                    {statuses.map((status) => {
                        const isActive = status === 'All' ? !selectedStatus : selectedStatus === status;
                        return (
                            <TouchableOpacity
                                key={status}
                                style={[styles.filterChip, isActive && styles.filterChipActive]}
                                onPress={() => onStatusChange(status === 'All' ? '' : status)}
                                activeOpacity={0.7}
                            >
                                <Text style={[styles.filterChipText, isActive && styles.filterChipTextActive]}>
                                    {status}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </ScrollView>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255,255,255,0.03)',
        paddingVertical: 16,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(255,255,255,0.06)',
    },
    filterSection: {
        marginBottom: 12,
    },
    filterLabel: {
        fontSize: 11,
        fontWeight: '700',
        color: 'rgba(255,255,255,0.4)',
        marginLeft: 20,
        marginBottom: 10,
        letterSpacing: 1,
    },
    filterList: {
        paddingHorizontal: 16,
    },
    filterChip: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 24,
        backgroundColor: 'rgba(255,255,255,0.06)',
        marginHorizontal: 4,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    filterChipActive: {
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        borderColor: 'rgba(99, 102, 241, 0.4)',
    },
    chipIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    filterChipText: {
        fontSize: 13,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.5)',
    },
    filterChipTextActive: {
        color: '#a5b4fc',
    },
});
