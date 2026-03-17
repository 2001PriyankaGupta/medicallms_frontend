import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, StatusBar, Modal, TouchableWithoutFeedback } from 'react-native';
import { X, ChevronDown } from 'lucide-react-native';

const RegisterScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [selectedExam, setSelectedExam] = useState('NEET PG');

    const exams = ['NEET PG', 'NEXT', 'FMGE', 'INI-CET'];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />
            <ScrollView contentContainerStyle={styles.container}>

                <TouchableOpacity style={styles.closeButton} onPress={() => navigation.goBack()}>
                    <X color="#1E293B" size={24} />
                </TouchableOpacity>

                <View style={styles.header}>
                    <Text style={styles.createTitle}>Create</Text>
                    <Text style={styles.academicTitle}>Academic ID</Text>
                    <Text style={styles.subtitle}>Join 50k+ aspirants on the AI platform.</Text>
                </View>

                <View style={styles.form}>
                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>FULL NAME</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="Dr. Your Name"
                                placeholderTextColor="#94A3B8"
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>PROFESSIONAL EMAIL</Text>
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                placeholder="name@institution.edu"
                                placeholderTextColor="#94A3B8"
                                keyboardType="email-address"
                            />
                        </View>
                    </View>

                    <View style={styles.inputGroup}>
                        <Text style={styles.label}>TARGET EXAM</Text>
                        <TouchableOpacity
                            style={styles.pickerContainer}
                            onPress={() => setIsDropdownOpen(!isDropdownOpen)}
                        >
                            <Text style={styles.pickerText}>{selectedExam}</Text>
                            <ChevronDown color="#7FA6E8" size={20} />
                        </TouchableOpacity>

                        {isDropdownOpen && (
                            <View style={styles.dropdownContainer}>
                                {exams.map((exam) => (
                                    <TouchableOpacity
                                        key={exam}
                                        style={[
                                            styles.dropdownItem,
                                            selectedExam === exam && styles.dropdownItemSelected
                                        ]}
                                        onPress={() => {
                                            setSelectedExam(exam);
                                            setIsDropdownOpen(false);
                                        }}
                                    >
                                        <Text style={[
                                            styles.dropdownItemText,
                                            selectedExam === exam && styles.dropdownItemTextSelected
                                        ]}>
                                            {exam}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        )}
                    </View>

                    <TouchableOpacity
                        style={styles.button}
                        onPress={() => navigation.navigate('Verify', { isNewUser: true })}
                    >
                        <Text style={styles.buttonText}>Initialize Academy Account</Text>
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F5F9FF',
    },
    container: {
        padding: 24,
    },
    closeButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        marginBottom: 20,
    },
    header: {
        marginBottom: 40,
    },
    createTitle: {
        fontSize: 40,
        fontWeight: '900',
        color: '#1E293B',
    },
    academicTitle: {
        fontSize: 40,
        fontWeight: '900',
        color: '#7FA6E8',
        marginTop: -10,
    },
    subtitle: {
        fontSize: 16,
        color: '#64748B',
        marginTop: 10,
        fontWeight: '500',
    },
    form: {
        marginTop: 20,
    },
    inputGroup: {
        marginBottom: 24,
        zIndex: 1,
    },
    label: {
        fontSize: 12,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1,
        marginBottom: 8,
    },
    inputContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        height: 65,
        paddingHorizontal: 20,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    pickerContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        height: 65,
        paddingHorizontal: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    input: {
        fontSize: 18,
        color: '#1E293B',
        fontWeight: '600',
    },
    pickerText: {
        fontSize: 18,
        color: '#1E293B',
        fontWeight: '700',
    },
    dropdownContainer: {
        marginTop: 5,
        backgroundColor: '#FFFFFF',
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        overflow: 'hidden',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    dropdownItem: {
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    dropdownItemSelected: {
        backgroundColor: '#1E6CEB', // Blue selection color from image
    },
    dropdownItemText: {
        fontSize: 18,
        color: '#1E293B',
        fontWeight: '600',
    },
    dropdownItemTextSelected: {
        color: '#FFFFFF',
        fontWeight: '700',
    },
    button: {
        backgroundColor: '#7FA6E8',
        height: 85,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 30,
        elevation: 4,
        shadowColor: '#7FA6E8',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 20,
        fontWeight: '800',
    },
});

export default RegisterScreen;
