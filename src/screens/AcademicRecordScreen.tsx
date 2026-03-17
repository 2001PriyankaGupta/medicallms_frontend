import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { ArrowLeft, Zap } from 'lucide-react-native';

const AcademicRecordScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [selectedYear, setSelectedYear] = useState('1');

    const years = ['1', '2', '3', '4', '5', '6', 'Completed'];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />
            <View style={styles.topBar}>
                <View style={styles.progressBar}>
                    <View style={styles.progressFill} />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>Academic</Text>
                    <Text style={styles.subTitle}>Record</Text>
                    <Text style={styles.stepText}>STEP 2 OF 3 • PROFILE MASTERY</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>UNIVERSITY / COLLEGE NAME</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: AIIMS, New Delhi"
                            placeholderTextColor="#94A3B8"
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>CURRENT ACADEMIC YEAR</Text>
                    <View style={styles.yearGrid}>
                        {years.map((year) => (
                            <TouchableOpacity
                                key={year}
                                style={[
                                    styles.yearBox,
                                    selectedYear === year && styles.yearBoxActive,
                                    year === 'Completed' && styles.completedBox
                                ]}
                                onPress={() => setSelectedYear(year)}
                            >
                                <Text style={[styles.yearText, selectedYear === year && styles.yearTextActive]}>
                                    {year}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <View style={styles.spacer} />

                <View style={styles.footerRow}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <ArrowLeft color="#1E293B" size={24} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.confirmButton}
                        onPress={() => navigation.navigate('FinalVerification')}
                    >
                        <Text style={styles.confirmButtonText}>Confirm</Text>
                        <Zap color="#FFFFFF" size={20} fill="#FFFFFF" />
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
    topBar: {
        paddingHorizontal: 24,
        paddingTop: 10,
    },
    progressBar: {
        height: 6,
        backgroundColor: 'rgba(127, 166, 232, 0.1)',
        borderRadius: 3,
        width: '100%',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#7FA6E8',
        borderRadius: 3,
        width: '66%',
    },
    container: {
        padding: 24,
        flexGrow: 1,
    },
    header: {
        marginTop: 40,
        marginBottom: 40,
    },
    mainTitle: {
        fontSize: 40,
        fontWeight: '300',
        color: '#1E293B',
    },
    subTitle: {
        fontSize: 48,
        fontWeight: '900',
        color: '#7FA6E8',
        marginTop: -10,
    },
    stepText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: 2,
        marginTop: 10,
    },
    section: {
        marginBottom: 40,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: 1.5,
        marginBottom: 16,
    },
    inputContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        height: 80,
        paddingHorizontal: 20,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    input: {
        fontSize: 18,
        color: '#1E293B',
        fontWeight: '700',
    },
    yearGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    yearBox: {
        width: '23%',
        height: 70,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 15,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    completedBox: {
        width: '48%',
    },
    yearBoxActive: {
        backgroundColor: '#7FA6E8',
        borderColor: '#7FA6E8',
        elevation: 4,
        shadowColor: '#7FA6E8',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    yearText: {
        fontSize: 16,
        fontWeight: '800',
        color: '#64748B',
    },
    yearTextActive: {
        color: '#FFFFFF',
    },
    spacer: {
        flex: 1,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    backButton: {
        width: 85,
        height: 85,
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    confirmButton: {
        backgroundColor: '#7FA6E8',
        height: 85,
        width: '70%',
        borderRadius: 30,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
    },
    confirmButtonText: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '800',
        marginRight: 8,
    },
});

export default AcademicRecordScreen;
