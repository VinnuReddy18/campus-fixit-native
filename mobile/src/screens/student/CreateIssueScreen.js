import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    ActivityIndicator,
    Alert,
    Dimensions,
} from 'react-native';
import { useIssues } from '../../context/IssueContext';
import ImagePickerComponent from '../../components/ImagePickerComponent';

const { height } = Dimensions.get('window');
const categories = ['Electrical', 'Water', 'Internet', 'Infrastructure'];

const getCategoryConfig = (cat) => {
    switch (cat) {
        case 'Electrical': return { icon: '⚡', color: '#fbbf24', bg: 'rgba(251, 191, 36, 0.15)' };
        case 'Water': return { icon: '💧', color: '#3b82f6', bg: 'rgba(59, 130, 246, 0.15)' };
        case 'Internet': return { icon: '📶', color: '#8b5cf6', bg: 'rgba(139, 92, 246, 0.15)' };
        case 'Infrastructure': return { icon: '🏗️', color: '#f97316', bg: 'rgba(249, 115, 22, 0.15)' };
        default: return { icon: '📋', color: '#6b7280', bg: 'rgba(107, 114, 128, 0.15)' };
    }
};

export default function CreateIssueScreen({ navigation }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('');
    const [image, setImage] = useState(null);
    const { createIssue, isLoading } = useIssues();

    const handleSubmit = async () => {
        if (!title.trim()) {
            Alert.alert('Error', 'Please enter a title');
            return;
        }
        if (!description.trim()) {
            Alert.alert('Error', 'Please enter a description');
            return;
        }
        if (!category) {
            Alert.alert('Error', 'Please select a category');
            return;
        }

        const formData = new FormData();
        formData.append('title', title.trim());
        formData.append('description', description.trim());
        formData.append('category', category);

        if (image) {
            const filename = image.uri.split('/').pop();
            const match = /\.(\w+)$/.exec(filename);
            const type = match ? `image/${match[1]}` : 'image/jpeg';
            formData.append('photo', { uri: image.uri, name: filename, type });
        }

        const result = await createIssue(formData);

        if (result.success) {
            Alert.alert('Success', 'Issue reported successfully!', [
                { text: 'OK', onPress: () => navigation.goBack() }
            ]);
        } else {
            Alert.alert('Error', result.error || 'Failed to create issue');
        }
    };

    return (
        <View style={styles.container}>
            <KeyboardAvoidingView
                style={styles.keyboardView}
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            >
                <ScrollView
                    contentContainerStyle={styles.scrollContent}
                    keyboardShouldPersistTaps="handled"
                    showsVerticalScrollIndicator={false}
                >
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
                        <Text style={styles.headerTitle}>Report Issue</Text>
                        <Text style={styles.headerSubtitle}>Help improve your campus</Text>
                    </View>

                    {/* Form */}
                    <View style={styles.form}>
                        {/* Title */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Issue Title *</Text>
                            <View style={styles.inputWrapper}>
                                <TextInput
                                    style={styles.input}
                                    placeholder="e.g., Broken AC in Room 101"
                                    placeholderTextColor="rgba(255,255,255,0.4)"
                                    value={title}
                                    onChangeText={setTitle}
                                    maxLength={100}
                                />
                            </View>
                            <Text style={styles.charCount}>{title.length}/100</Text>
                        </View>

                        {/* Category */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Category *</Text>
                            <View style={styles.categoryGrid}>
                                {categories.map((cat) => {
                                    const config = getCategoryConfig(cat);
                                    const isSelected = category === cat;
                                    return (
                                        <TouchableOpacity
                                            key={cat}
                                            style={[
                                                styles.categoryButton,
                                                isSelected && { backgroundColor: config.bg, borderColor: config.color },
                                            ]}
                                            onPress={() => setCategory(cat)}
                                            activeOpacity={0.7}
                                        >
                                            <Text style={styles.categoryIcon}>{config.icon}</Text>
                                            <Text style={[
                                                styles.categoryText,
                                                isSelected && { color: config.color }
                                            ]}>
                                                {cat}
                                            </Text>
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </View>

                        {/* Description */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Description *</Text>
                            <View style={[styles.inputWrapper, styles.textAreaWrapper]}>
                                <TextInput
                                    style={[styles.input, styles.textArea]}
                                    placeholder="Describe the issue in detail..."
                                    placeholderTextColor="rgba(255,255,255,0.4)"
                                    value={description}
                                    onChangeText={setDescription}
                                    multiline
                                    numberOfLines={5}
                                    textAlignVertical="top"
                                    maxLength={500}
                                />
                            </View>
                            <Text style={styles.charCount}>{description.length}/500</Text>
                        </View>

                        {/* Image */}
                        <View style={styles.inputGroup}>
                            <Text style={styles.label}>Photo (Optional)</Text>
                            <Text style={styles.photoHint}>A photo helps us understand the issue better</Text>
                            <ImagePickerComponent
                                image={image}
                                onImageSelected={setImage}
                                onImageRemoved={() => setImage(null)}
                            />
                        </View>

                        {/* Submit Button */}
                        <TouchableOpacity
                            style={[styles.submitButton, isLoading && styles.submitButtonDisabled]}
                            onPress={handleSubmit}
                            disabled={isLoading}
                            activeOpacity={0.8}
                        >
                            {isLoading ? (
                                <ActivityIndicator color="#0f0f23" />
                            ) : (
                                <>
                                    <Text style={styles.submitButtonText}>Submit Issue</Text>
                                    <Text style={styles.submitButtonIcon}>→</Text>
                                </>
                            )}
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#0f0f23',
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 40,
    },
    header: {
        paddingTop: 50,
        paddingBottom: 24,
        paddingHorizontal: 20,
        overflow: 'hidden',
    },
    headerBg: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: '#1a1a3e',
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
        backgroundColor: 'rgba(16, 185, 129, 0.2)',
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
        marginBottom: 4,
        letterSpacing: -0.5,
    },
    headerSubtitle: {
        fontSize: 15,
        color: 'rgba(255,255,255,0.6)',
    },
    form: {
        padding: 20,
    },
    inputGroup: {
        marginBottom: 24,
    },
    label: {
        fontSize: 14,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 10,
    },
    inputWrapper: {
        backgroundColor: 'rgba(255,255,255,0.06)',
        borderRadius: 14,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    input: {
        padding: 16,
        fontSize: 15,
        color: '#ffffff',
    },
    textAreaWrapper: {
        minHeight: 120,
    },
    textArea: {
        height: 100,
        paddingTop: 16,
    },
    charCount: {
        fontSize: 11,
        color: 'rgba(255,255,255,0.4)',
        textAlign: 'right',
        marginTop: 6,
    },
    categoryGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    categoryButton: {
        width: '47%',
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 14,
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderWidth: 1.5,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    categoryIcon: {
        fontSize: 22,
        marginRight: 10,
    },
    categoryText: {
        fontSize: 14,
        fontWeight: '600',
        color: 'rgba(255,255,255,0.5)',
    },
    photoHint: {
        fontSize: 12,
        color: 'rgba(255,255,255,0.4)',
        marginBottom: 12,
    },
    submitButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#10b981',
        borderRadius: 16,
        padding: 18,
        marginTop: 8,
        shadowColor: '#10b981',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 16,
        elevation: 8,
    },
    submitButtonDisabled: {
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
    },
    submitButtonText: {
        color: '#ffffff',
        fontSize: 17,
        fontWeight: '700',
        marginRight: 8,
    },
    submitButtonIcon: {
        color: '#ffffff',
        fontSize: 20,
    },
});
