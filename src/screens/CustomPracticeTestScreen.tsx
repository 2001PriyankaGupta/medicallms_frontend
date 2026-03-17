import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions, Switch, Pressable } from 'react-native';
import { ChevronLeft, ChevronDown, Clock, Lightbulb, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const CustomPracticeTestScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [subject, setSubject] = useState('Anatomy');
    const [topic, setTopic] = useState('All Topics');
    const [questionCount, setQuestionCount] = useState(20);
    const [difficulty, setDifficulty] = useState('MIXED');
    const [timerEnabled, setTimerEnabled] = useState(false);

    const [subjectDropdown, setSubjectDropdown] = useState(false);
    const [topicDropdown, setTopicDropdown] = useState(false);

    const subjects = ['Anatomy', 'Physiology', 'Biochemistry', 'Pathology', 'Pharmacology', 'Microbiology'];
    const topics = ['All Topics', 'Neuroanatomy', 'Thorax', 'Abdomen', 'Upper Limb', 'Lower Limb', 'Embryology'];
    const counts = [10, 20, 50, 100];
    const difficulties = ['MIXED', 'EASY', 'MODERATE', 'HARD'];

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
                    <Text style={styles.customText}>Custom</Text>
                    <Text style={styles.practiceText}>Practice Test</Text>
                </View>

                {/* Form Card */}
                <View style={styles.formCard}>
                    {/* Select Subject */}
                    <Text style={styles.label}>SELECT SUBJECT</Text>
                    <TouchableOpacity
                        style={styles.dropdown}
                        onPress={() => setSubjectDropdown(!subjectDropdown)}
                    >
                        <Text style={styles.dropdownValue}>{subject}</Text>
                        <ChevronDown color="#94A3B8" size={20} />
                    </TouchableOpacity>
                    {subjectDropdown && (
                        <View style={styles.dropdownItems}>
                            {subjects.map((item) => (
                                <TouchableOpacity
                                    key={item}
                                    style={[styles.dropdownItem, subject === item && styles.activeItem]}
                                    onPress={() => { setSubject(item); setSubjectDropdown(false); }}
                                >
                                    <Text style={[styles.itemText, subject === item && styles.activeItemText]}>{item}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    {/* Select Topic */}
                    <Text style={[styles.label, { marginTop: 25 }]}>SELECT TOPIC</Text>
                    <TouchableOpacity
                        style={styles.dropdown}
                        onPress={() => setTopicDropdown(!topicDropdown)}
                    >
                        <Text style={styles.dropdownValue}>{topic}</Text>
                        <ChevronDown color="#94A3B8" size={20} />
                    </TouchableOpacity>
                    {topicDropdown && (
                        <View style={styles.dropdownItems}>
                            {topics.map((item) => (
                                <TouchableOpacity
                                    key={item}
                                    style={[styles.dropdownItem, topic === item && styles.activeItem]}
                                    onPress={() => { setTopic(item); setTopicDropdown(false); }}
                                >
                                    <Text style={[styles.itemText, topic === item && styles.activeItemText]}>{item}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    )}

                    {/* Question Count */}
                    <View style={styles.rowLabel}>
                        <Text style={styles.label}>QUESTION COUNT</Text>
                        <Text style={styles.countValue}>{questionCount}</Text>
                    </View>
                    <View style={styles.selectionRow}>
                        {counts.map((c) => (
                            <TouchableOpacity
                                key={c}
                                style={[styles.countPill, questionCount === c && styles.activeCount]}
                                onPress={() => setQuestionCount(c)}
                            >
                                <Text style={[styles.pillText, questionCount === c && styles.activePillText]}>{c}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Difficulty Level */}
                    <Text style={[styles.label, { marginTop: 25 }]}>DIFFICULTY LEVEL</Text>
                    <View style={styles.difficultyGrid}>
                        {difficulties.map((d) => (
                            <TouchableOpacity
                                key={d}
                                style={[styles.diffBtn, difficulty === d && styles.activeDiff]}
                                onPress={() => setDifficulty(d)}
                            >
                                <Text style={[styles.diffBtnText, difficulty === d && styles.activeDiffText]}>{d}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Timer Switch */}
                    <View style={styles.timerCard}>
                        <View style={styles.timerIconBox}>
                            <Clock color="#94A3B8" size={20} />
                        </View>
                        <View style={styles.timerContent}>
                            <Text style={styles.timerTitle}>Enable Timer</Text>
                            <Text style={styles.timerSub}>1 MIN PER QUESTION</Text>
                        </View>
                        <Switch
                            trackColor={{ false: '#E2E8F0', true: '#86ACE3' }}
                            thumbColor={timerEnabled ? '#FFFFFF' : '#FFFFFF'}
                            onValueChange={setTimerEnabled}
                            value={timerEnabled}
                        />
                    </View>

                    {/* Start Button */}
                    <TouchableOpacity style={styles.startBtn} onPress={() => navigation.navigate('MockExam')}>
                        <Text style={styles.startBtnText}>START PRACTICE SESSION</Text>
                    </TouchableOpacity>
                </View>

                {/* Learning Mode Tip */}
                <View style={styles.learningModeBox}>
                    <View style={styles.tipIconBox}>
                        <Lightbulb color="#10B981" size={20} />
                    </View>
                    <Text style={styles.learningText}>
                        <Text style={styles.learningTitle}>Learning Mode: </Text>
                        Instant explanations are enabled for this mode to help you reinforce concepts as you practice.
                    </Text>
                </View>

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
        marginTop: 20,
        marginBottom: 30,
    },
    customText: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
    },
    practiceText: {
        fontSize: 42,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -10,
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
        marginBottom: 20,
    },
    label: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1.5,
        marginBottom: 12,
        opacity: 0.7,
    },
    dropdown: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#E2E8F0',
        borderRadius: 20,
        height: 60,
        paddingHorizontal: 20,
    },
    dropdownValue: {
        fontSize: 16,
        fontWeight: '800',
        color: '#1E293B',
    },
    dropdownItems: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        marginTop: 10,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        overflow: 'hidden',
        elevation: 5,
    },
    dropdownItem: {
        paddingVertical: 15,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    activeItem: {
        backgroundColor: '#2563EB',
    },
    itemText: {
        fontSize: 16,
        fontWeight: '600',
        color: '#1E293B',
    },
    activeItemText: {
        color: '#FFFFFF',
    },
    rowLabel: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 25,
        marginBottom: 15,
    },
    countValue: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    selectionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
    },
    countPill: {
        flex: 1,
        height: 55,
        backgroundColor: '#F8FAFF',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    activeCount: {
        backgroundColor: '#86ACE3',
        borderColor: '#86ACE3',
        elevation: 3,
    },
    pillText: {
        fontSize: 14,
        fontWeight: '900',
        color: '#94A3B8',
    },
    activePillText: {
        color: '#FFFFFF',
    },
    difficultyGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 10,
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
    },
    activeDiff: {
        borderColor: '#86ACE3',
        backgroundColor: '#86ACE310',
        borderWidth: 2,
    },
    diffBtnText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
    },
    activeDiffText: {
        color: '#86ACE3',
    },
    timerCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFF',
        borderRadius: 20,
        padding: 20,
        marginTop: 30,
        marginBottom: 35,
    },
    timerIconBox: {
        width: 44,
        height: 44,
        backgroundColor: '#FFFFFF',
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    timerContent: {
        flex: 1,
    },
    timerTitle: {
        fontSize: 14,
        fontWeight: '900',
        color: '#1E293B',
    },
    timerSub: {
        fontSize: 9,
        fontWeight: '800',
        color: '#94A3B8',
        marginTop: 2,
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
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1,
    },
    learningModeBox: {
        backgroundColor: '#ECFDF5',
        borderRadius: 30,
        padding: 25,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#D1FAE5',
    },
    tipIconBox: {
        width: 40,
        height: 40,
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    learningText: {
        flex: 1,
        fontSize: 12,
        color: '#065F46',
        lineHeight: 18,
    },
    learningTitle: {
        fontWeight: '900',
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

export default CustomPracticeTestScreen;
