import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions, Switch } from 'react-native';
import { ChevronLeft, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const CustomMockTestScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [syllabus, setSyllabus] = useState('FULL');
    const [questions, setQuestions] = useState(50);
    const [difficulty, setDifficulty] = useState('MIXED');
    const [timeLimit, setTimeLimit] = useState(50);

    const questionOptions = [50, 100, 200];
    const difficulties = ['MIXED', 'EASY', 'MEDIUM', 'HARD'];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.titleSection}>
                    <Text style={styles.customizeText}>Customize</Text>
                    <Text style={styles.mockTestText}>Mock Test</Text>
                </View>

                {/* Test Pace Card */}
                <View style={styles.paceCard}>
                    <View style={styles.paceHeader}>
                        <Text style={styles.paceLabel}>TEST PACE</Text>
                        <View style={styles.examModeBadge}>
                            <Text style={styles.examModeText}>EXAM MODE</Text>
                        </View>
                    </View>
                    <View style={styles.paceValueRow}>
                        <Text style={styles.paceValue}>60</Text>
                        <Text style={styles.paceUnit}>sec/q</Text>
                    </View>
                    <Text style={styles.paceDesc}>
                        Strict exam conditions. No explanations or hints during the test. Review is only available after final submission.
                    </Text>
                </View>

                {/* Scope Selection */}
                <View style={styles.formCard}>
                    <Text style={styles.sectionLabel}>SYLLABUS SCOPE</Text>
                    <View style={styles.scopeRow}>
                        <TouchableOpacity
                            style={[styles.scopeBtn, syllabus === 'FULL' && styles.activeScopeBtn]}
                            onPress={() => setSyllabus('FULL')}
                        >
                            <Text style={[styles.scopeBtnText, syllabus === 'FULL' && styles.activeScopeBtnText]}>FULL SYLLABUS</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.scopeBtn, syllabus === 'SELECTED' && styles.activeScopeBtn]}
                            onPress={() => setSyllabus('SELECTED')}
                        >
                            <Text style={[styles.scopeBtnText, syllabus === 'SELECTED' && styles.activeScopeBtnText]}>SELECTED SUBJECTS</Text>
                        </TouchableOpacity>
                    </View>

                    {/* Questions Count */}
                    <View style={styles.rowHeader}>
                        <Text style={styles.sectionLabel}>QUESTIONS</Text>
                        <Text style={styles.rowValue}>{questions}</Text>
                    </View>
                    <View style={styles.countRow}>
                        {questionOptions.map((opt) => (
                            <TouchableOpacity
                                key={opt}
                                style={[styles.countBtn, questions === opt && styles.activeCountBtn]}
                                onPress={() => setQuestions(opt)}
                            >
                                <Text style={[styles.countBtnText, questions === opt && styles.activeCountBtnText]}>{opt} Qs</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Time Limit */}
                    <View style={styles.rowHeader}>
                        <Text style={styles.sectionLabel}>TIME LIMIT</Text>
                        <Text style={styles.rowValue}>{timeLimit} mins</Text>
                    </View>
                    <View style={styles.timeSliderBox}>
                        <View style={styles.sliderTrack}>
                            <View style={[styles.sliderFill, { width: '50%' }]} />
                            <View style={styles.sliderThumb} />
                        </View>
                        <View style={styles.sliderLabels}>
                            <Text style={styles.sliderLimitText}>10 MINS</Text>
                            <Text style={styles.sliderLimitTextActive}>LIMIT: 50 MINS (MAX)</Text>
                        </View>
                        <Text style={styles.sliderTip}>
                            Reduce time to improve speed & accuracy. You cannot exceed 1 min/question.
                        </Text>
                    </View>

                    {/* Difficulty */}
                    <Text style={[styles.sectionLabel, { marginTop: 25 }]}>DIFFICULTY</Text>
                    <View style={styles.difficultyGrid}>
                        {difficulties.map((diff) => (
                            <TouchableOpacity
                                key={diff}
                                style={[styles.diffBtn, difficulty === diff && styles.activeDiffBtn]}
                                onPress={() => setDifficulty(diff)}
                            >
                                <Text style={[styles.diffBtnText, difficulty === diff && styles.activeDiffBtnText]}>{diff}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                {/* Start Button */}
                <TouchableOpacity style={styles.startBtn} onPress={() => navigation.navigate('MockExam')}>
                    <Text style={styles.startBtnText}>Create & Start Test</Text>
                </TouchableOpacity>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Home')}>
                    <HomeIcon color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>HOME</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('LiveSchedules')}>
                    <Antenna color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>LIVE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('PracticeHub')}>
                    <CheckSquare color="#FFFFFF" size={24} />
                    <Text style={styles.footerTextActive}>PRACTICE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('AICore')}>
                    <Bot color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>AI CORE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('StudyTracker')}>
                    <BarChart3 color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>TRACKER</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F5F9FF',
    },
    header: {
        height: 60,
        justifyContent: 'center',
        paddingHorizontal: 15,
    },
    backBtn: {
        padding: 5,
    },
    container: {
        flex: 1,
        paddingHorizontal: 25,
    },
    titleSection: {
        marginTop: 10,
        marginBottom: 25,
    },
    customizeText: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
    },
    mockTestText: {
        fontSize: 42,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -10,
    },
    paceCard: {
        backgroundColor: '#86ACE3',
        borderRadius: 35,
        padding: 25,
        elevation: 10,
        shadowColor: '#86ACE3',
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        marginBottom: 30,
    },
    paceHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    paceLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: 1.5,
        opacity: 0.8,
    },
    examModeBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
    },
    examModeText: {
        fontSize: 9,
        fontWeight: '900',
        color: '#FFFFFF',
    },
    paceValueRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 15,
    },
    paceValue: {
        fontSize: 52,
        fontWeight: '900',
        color: '#FFFFFF',
    },
    paceUnit: {
        fontSize: 18,
        fontWeight: '900',
        color: '#FFFFFF',
        marginLeft: 8,
        opacity: 0.9,
    },
    paceDesc: {
        fontSize: 11,
        color: '#FFFFFF',
        lineHeight: 18,
        fontWeight: '600',
        opacity: 0.9,
    },
    formCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        marginBottom: 25,
    },
    sectionLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1.5,
        marginBottom: 15,
        opacity: 0.7,
    },
    scopeRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 30,
    },
    scopeBtn: {
        flex: 1,
        height: 55,
        backgroundColor: '#F8FAFF',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    activeScopeBtn: {
        backgroundColor: '#86ACE3',
        borderColor: '#86ACE3',
    },
    scopeBtnText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
    },
    activeScopeBtnText: {
        color: '#FFFFFF',
    },
    rowHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10,
    },
    rowValue: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    countRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
        marginTop: 15,
        marginBottom: 30,
    },
    countBtn: {
        flex: 1,
        height: 55,
        backgroundColor: '#F8FAFF',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    activeCountBtn: {
        backgroundColor: '#86ACE3',
        borderColor: '#86ACE3',
        elevation: 3,
    },
    countBtnText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#94A3B8',
    },
    activeCountBtnText: {
        color: '#FFFFFF',
    },
    timeSliderBox: {
        marginTop: 20,
        marginBottom: 30,
    },
    sliderTrack: {
        height: 12,
        backgroundColor: '#F1F5F9',
        borderRadius: 6,
        flexDirection: 'row',
        alignItems: 'center',
    },
    sliderFill: {
        height: 12,
        backgroundColor: '#86ACE3',
        borderRadius: 6,
    },
    sliderThumb: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#86ACE3',
        borderWidth: 4,
        borderColor: '#FFFFFF',
        marginLeft: -12,
        elevation: 3,
    },
    sliderLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    sliderLimitText: {
        fontSize: 8,
        fontWeight: '900',
        color: '#CBD5E1',
    },
    sliderLimitTextActive: {
        fontSize: 8,
        fontWeight: '900',
        color: '#86ACE3',
    },
    sliderTip: {
        fontSize: 10,
        color: '#64748B',
        textAlign: 'center',
        fontStyle: 'italic',
        marginTop: 15,
        lineHeight: 14,
        paddingHorizontal: 20,
    },
    difficultyGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 10,
        marginTop: 5,
    },
    diffBtn: {
        width: '48%',
        height: 55,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
        marginBottom: 2,
    },
    activeDiffBtn: {
        borderColor: '#86ACE3',
        backgroundColor: '#86ACE310',
        borderWidth: 2,
    },
    diffBtnText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
    },
    activeDiffBtnText: {
        color: '#86ACE3',
    },
    startBtn: {
        backgroundColor: '#86ACE3',
        height: 65,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        shadowColor: '#86ACE3',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
    },
    startBtnText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 1,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: width,
        height: 85,
        backgroundColor: '#7FA6E8',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingBottom: 15,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
    },
    footerItem: {
        alignItems: 'center',
    },
    footerText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 4,
        opacity: 0.6,
    },
    footerTextActive: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 4,
    },
});

export default CustomMockTestScreen;
