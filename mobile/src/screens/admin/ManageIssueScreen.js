import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
    ActivityIndicator,
    Alert,
} from 'react-native';
import { useIssues } from '../../context/IssueContext';

const statuses = ['Open', 'In Progress', 'Resolved'];

const getStatusConfig = (status) => {
    switch (status) {
        case 'Open': return { color: '#ef4444', bg: 'rgba(239, 68, 68, 0.15)' };
        case 'In Progress': return { color: '#f59e0b', bg: 'rgba(245, 158, 11, 0.15)' };
        case 'Resolved': return { color: '#10b981', bg: 'rgba(16, 185, 129, 0.15)' };
        default: return { color: '#6b7280', bg: 'rgba(107, 114, 128, 0.15)' };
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

export default function ManageIssueScreen({ route, navigation }) {
    const { issueId } = route.params;
    const { currentIssue, isLoading, fetchIssueById, updateIssueStatus, addRemarks } = useIssues();

    const [selectedStatus, setSelectedStatus] = useState('');
    const [remarksText, setRemarksText] = useState('');
    const [updating, setUpdating] = useState(false);

    useEffect(() => {
        fetchIssueById(issueId);
    }, [issueId]);

    useEffect(() => {
        if (currentIssue) {
            setSelectedStatus(currentIssue.status);
            setRemarksText(currentIssue.remarks || '');
        }
    }, [currentIssue]);

    const handleStatusUpdate = async () => {
        if (selectedStatus === currentIssue.status) {
            Alert.alert('Info', 'Please select a different status');
            return;
        }

        setUpdating(true);
        const result = await updateIssueStatus(issueId, selectedStatus);
        setUpdating(false);

        if (result.success) {
            Alert.alert('Success', 'Status updated successfully!');
        } else {
            Alert.alert('Error', result.error || 'Failed to update status');
        }
    };

    const handleRemarksUpdate = async () => {
        if (!remarksText.trim()) {
            Alert.alert('Error', 'Please enter remarks');
            return;
        }

        setUpdating(true);
        const result = await addRemarks(issueId, remarksText.trim());
        setUpdating(false);

        if (result.success) {
            Alert.alert('Success', 'Remarks added successfully!');
        } else {
            Alert.alert('Error', result.error || 'Failed to add remarks');
        }
    };

    if (isLoading || !currentIssue) {
        return (
            <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#8b5cf6" />
                <Text style={styles.loadingText}>Loading...</Text>
            </View>
        );
    }

    const statusConfig = getStatusConfig(currentIssue.status);
    const categoryConfig = getCategoryConfig(currentIssue.category);

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerBg} />
                <View style={styles.headerCircle} />

                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Text style={styles.backButtonText}>← Back</Text>
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Manage Issue</Text>
            </View>

            <View style={styles.content}>
                {/* Issue Info Card */}
                <View style={styles.card}>
                    <View style={styles.infoRow}>
                        <View style={[styles.statusBadge, { backgroundColor: statusConfig.bg }]}>
                            <Text style={[styles.statusText, { color: statusConfig.color }]}>
                                {currentIssue.status}
                            </Text>
                        </View>
                        <View style={[styles.categoryTag, { backgroundColor: 'rgba(255,255,255,0.08)' }]}>
                            <Text style={styles.categoryIcon}>{categoryConfig.icon}</Text>
                            <Text style={[styles.categoryText, { color: categoryConfig.color }]}>
                                {currentIssue.category}
                            </Text>
                        </View>
                    </View>

                    <Text style={styles.issueTitle}>{currentIssue.title}</Text>
                    <Text style={styles.issueDescription}>{currentIssue.description}</Text>

                    {currentIssue.user && (
                        <View style={styles.reporterInfo}>
                            <Text style={styles.reporterLabel}>Reported by</Text>
                            <Text style={styles.reporterName}>👤 {currentIssue.user.name}</Text>
                            <Text style={styles.reporterEmail}>{currentIssue.user.email}</Text>
                        </View>
                    )}
                </View>

                {/* Photo */}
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

                {/* Update Status */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>🔄 Update Status</Text>
                    <View style={styles.statusButtons}>
                        {statuses.map((status) => {
                            const config = getStatusConfig(status);
                            const isSelected = selectedStatus === status;
                            return (
                                <TouchableOpacity
                                    key={status}
                                    style={[
                                        styles.statusButton,
                                        isSelected && { backgroundColor: config.bg, borderColor: config.color },
                                    ]}
                                    onPress={() => setSelectedStatus(status)}
                                    activeOpacity={0.7}
                                >
                                    <Text style={[
                                        styles.statusButtonText,
                                        isSelected && { color: config.color },
                                    ]}>
                                        {status}
                                    </Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    <TouchableOpacity
                        style={[styles.updateButton, updating && styles.updateButtonDisabled]}
                        onPress={handleStatusUpdate}
                        disabled={updating}
                        activeOpacity={0.8}
                    >
                        {updating ? (
                            <ActivityIndicator color="#ffffff" size="small" />
                        ) : (
                            <Text style={styles.updateButtonText}>Update Status</Text>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Add Remarks */}
                <View style={styles.card}>
                    <Text style={styles.sectionTitle}>💬 Admin Remarks</Text>
                    <View style={styles.remarksInputWrapper}>
                        <TextInput
                            style={styles.remarksInput}
                            placeholder="Add remarks or notes..."
                            placeholderTextColor="rgba(255,255,255,0.4)"
                            value={remarksText}
                            onChangeText={setRemarksText}
                            multiline
                            numberOfLines={4}
                            textAlignVertical="top"
                        />
                    </View>

                    <TouchableOpacity
                        style={[styles.remarksButton, updating && styles.updateButtonDisabled]}
                        onPress={handleRemarksUpdate}
                        disabled={updating}
                        activeOpacity={0.8}
                    >
                        {updating ? (
                            <ActivityIndicator color="#ffffff" size="small" />
                        ) : (
                            <Text style={styles.remarksButtonText}>
                                {currentIssue.remarks ? 'Update Remarks' : 'Add Remarks'}
                            </Text>
                        )}
                    </TouchableOpacity>
                </View>

                {/* Quick Resolve */}
                {currentIssue.status !== 'Resolved' && (
                    <TouchableOpacity
                        style={styles.resolveButton}
                        onPress={async () => {
                            setUpdating(true);
                            await updateIssueStatus(issueId, 'Resolved');
                            setUpdating(false);
                            Alert.alert('Success', 'Issue marked as resolved!', [
                                { text: 'OK', onPress: () => navigation.goBack() }
                            ]);
                        }}
                        disabled={updating}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.resolveButtonText}>✓ Mark as Resolved</Text>
                    </TouchableOpacity>
                )}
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
        paddingBottom: 24,
        paddingHorizontal: 20,
        overflow: 'hidden',
    },
    headerBg: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#2d1b4e',
        borderBottomLeftRadius: 32,
        borderBottomRightRadius: 32,
    },
    headerCircle: {
        position: 'absolute',
        top: -20,
        right: -30,
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: 'rgba(139, 92, 246, 0.25)',
    },
    backButton: {
        marginBottom: 16,
    },
    backButtonText: {
        color: 'rgba(255,255,255,0.7)',
        fontSize: 16,
        fontWeight: '500',
    },
    headerTitle: {
        fontSize: 32,
        fontWeight: '800',
        color: '#ffffff',
        letterSpacing: -0.5,
    },
    content: {
        padding: 16,
        paddingBottom: 40,
    },
    card: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 20,
        padding: 20,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.08)',
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    statusBadge: {
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    statusText: {
        fontSize: 13,
        fontWeight: '600',
    },
    categoryTag: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 14,
        paddingVertical: 8,
        borderRadius: 20,
    },
    categoryIcon: {
        fontSize: 14,
        marginRight: 6,
    },
    categoryText: {
        fontSize: 13,
        fontWeight: '600',
    },
    issueTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#ffffff',
        marginBottom: 10,
        lineHeight: 28,
    },
    issueDescription: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.6)',
        lineHeight: 22,
        marginBottom: 16,
    },
    reporterInfo: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        padding: 14,
        borderRadius: 14,
    },
    reporterLabel: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.4)',
        marginBottom: 6,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    reporterName: {
        fontSize: 15,
        fontWeight: '600',
        color: '#ffffff',
    },
    reporterEmail: {
        fontSize: 13,
        color: 'rgba(255,255,255,0.5)',
        marginTop: 2,
    },
    photo: {
        width: '100%',
        height: 200,
        borderRadius: 14,
        marginTop: 8,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.6)',
        marginBottom: 16,
    },
    statusButtons: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 16,
    },
    statusButton: {
        flex: 1,
        paddingVertical: 14,
        borderRadius: 14,
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.1)',
        backgroundColor: 'rgba(255,255,255,0.05)',
        alignItems: 'center',
    },
    statusButtonText: {
        fontSize: 13,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.5)',
    },
    updateButton: {
        backgroundColor: '#8b5cf6',
        borderRadius: 14,
        padding: 16,
        alignItems: 'center',
    },
    updateButtonDisabled: {
        backgroundColor: 'rgba(139, 92, 246, 0.5)',
    },
    updateButtonText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
    remarksInputWrapper: {
        backgroundColor: 'rgba(255,255,255,0.06)',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        marginBottom: 16,
    },
    remarksInput: {
        padding: 16,
        fontSize: 15,
        color: '#ffffff',
        minHeight: 100,
    },
    remarksButton: {
        backgroundColor: '#6366f1',
        borderRadius: 14,
        padding: 16,
        alignItems: 'center',
    },
    remarksButtonText: {
        color: '#ffffff',
        fontSize: 15,
        fontWeight: '600',
    },
    resolveButton: {
        backgroundColor: '#10b981',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 8,
    },
    resolveButtonText: {
        color: '#ffffff',
        fontSize: 17,
        fontWeight: '700',
    },
});
