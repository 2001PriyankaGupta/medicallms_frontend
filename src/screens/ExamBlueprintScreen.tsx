import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { CheckCircle2, Zap } from 'lucide-react-native';

const ExamBlueprintScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [selectedCurriculum, setSelectedCurriculum] = useState('NEET PG');
    const [selectedYear, setSelectedYear] = useState('2025');

    const curriculums = ['NEET PG', 'FMGE', 'INI CET'];
    const years = ['2025', '2026', '2027'];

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
                    <Text style={styles.examTitle}>Exam</Text>
                    <Text style={styles.blueprintTitle}>Blueprint</Text>
                    <Text style={styles.stepText}>STEP 1 OF 3 • PROFILE MASTERY</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>SELECT TARGET CURRICULUM</Text>
                    {curriculums.map((item) => (
                        <TouchableOpacity
                            key={item}
                            style={[styles.curriculumBox, selectedCurriculum === item && styles.curriculumBoxActive]}
                            onPress={() => setSelectedCurriculum(item)}
                        >
                            <Text style={[styles.curriculumText, selectedCurriculum === item && styles.curriculumTextActive]}>
                                {item}
                            </Text>
                            {selectedCurriculum === item && <CheckCircle2 color="#7FA6E8" size={20} />}
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>ATTEMPT YEAR</Text>
                    <View style={styles.yearRow}>
                        {years.map((year) => (
                            <TouchableOpacity
                                key={year}
                                style={[styles.yearBox, selectedYear === year && styles.yearBoxActive]}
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

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('AcademicRecord')}
                >
                    <Text style={styles.buttonText}>Confirm</Text>
                    <Zap color="#FFFFFF" size={20} fill="#FFFFFF" />
                </TouchableOpacity>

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
        width: '33%',
    },
    container: {
        padding: 24,
        flexGrow: 1,
    },
    header: {
        marginTop: 40,
        marginBottom: 40,
    },
    examTitle: {
        fontSize: 40,
        fontWeight: '300',
        color: '#1E293B',
    },
    blueprintTitle: {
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
    curriculumBox: {
        backgroundColor: '#FFFFFF',
        height: 50,
        borderRadius: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    curriculumBoxActive: {
        borderColor: '#7FA6E8',
        borderWidth: 2,
    },
    curriculumText: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
    },
    curriculumTextActive: {
        color: '#1E293B',
    },
    yearRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    yearBox: {
        width: '31%',
        height: 60,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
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
        fontSize: 18,
        fontWeight: '700',
        color: '#64748B',
    },
    yearTextActive: {
        color: '#FFFFFF',
    },
    spacer: {
        flex: 1,
    },
    button: {
        backgroundColor: '#7FA6E8',
        height: 85,
        borderRadius: 30,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
        elevation: 4,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '800',
        marginRight: 8,
    },
});

export default ExamBlueprintScreen;
