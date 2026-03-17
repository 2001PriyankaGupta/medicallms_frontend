import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, Shuffle, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const RandomPracticeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [questionCount, setQuestionCount] = useState('10 Qs');
    const [difficulty, setDifficulty] = useState('Mixed');

    const counts = ['10 Qs', '20 Qs', '50 Qs'];
    const difficulties = ['Mixed', 'Easy', 'Moderate', 'Hard'];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <View style={styles.titleContainer}>
                    <Text style={styles.headerTitle}>Random</Text>
                    <Text style={styles.headerSubtitle}>Practice</Text>
                </View>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Main Settings Card */}
                <View style={styles.settingsCard}>
                    {/* Mode Header */}
                    <View style={styles.modeHeader}>
                        <View style={styles.iconBox}>
                            <Shuffle color="#86ACE3" size={32} />
                        </View>
                        <View>
                            <Text style={styles.modeTitle}>Mixed MCQs</Text>
                            <Text style={styles.modeSubtitle}>SIMULATE EXAM CONDITIONS</Text>
                        </View>
                    </View>

                    {/* Question Count */}
                    <Text style={styles.label}>QUESTION COUNT</Text>
                    <View style={styles.selectionRow}>
                        {counts.map((count) => (
                            <TouchableOpacity
                                key={count}
                                style={[styles.pill, questionCount === count && styles.activePill]}
                                onPress={() => setQuestionCount(count)}
                            >
                                <Text style={[styles.pillText, questionCount === count && styles.activePillText]}>{count}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Difficulty Level */}
                    <Text style={[styles.label, { marginTop: 30 }]}>DIFFICULTY LEVEL</Text>
                    <View style={styles.difficultyGrid}>
                        {difficulties.map((level) => (
                            <TouchableOpacity
                                key={level}
                                style={[styles.diffBtn, difficulty === level && styles.activeDiffBtn]}
                                onPress={() => setDifficulty(level)}
                            >
                                <Text style={[styles.diffBtnText, difficulty === level && styles.activeDiffBtnText]}>{level}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Start Button */}
                    <TouchableOpacity
                        style={styles.startBtn}
                        onPress={() => navigation.navigate('MockExam')}
                    >
                        <Text style={styles.startBtnText}>START RANDOM SESSION</Text>
                    </TouchableOpacity>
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
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 15,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginRight: 15,
    },
    titleContainer: {
        justifyContent: 'center',
    },
    headerTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
    },
    headerSubtitle: {
        fontSize: 22,
        fontWeight: '300',
        color: '#94A3B8',
        marginTop: -5,
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
    settingsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 25,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        marginTop: 5,
    },
    modeHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 25,
    },
    iconBox: {
        width: 55,
        height: 55,
        backgroundColor: '#F0F7FF',
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    modeTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    modeSubtitle: {
        fontSize: 9,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
        marginTop: 2,
    },
    label: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1.2,
        marginBottom: 12,
        opacity: 0.7,
    },
    selectionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 10,
    },
    pill: {
        flex: 1,
        height: 50,
        backgroundColor: '#F8FAFF',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    activePill: {
        backgroundColor: '#86ACE3',
        borderColor: '#86ACE3',
        elevation: 3,
    },
    pillText: {
        fontSize: 12,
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
        marginBottom: 30,
    },
    diffBtn: {
        width: '48%',
        height: 50,
        backgroundColor: '#F8FAFF',
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    activeDiffBtn: {
        backgroundColor: '#86ACE3',
        borderColor: '#86ACE3',
        elevation: 3,
    },
    diffBtnText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#94A3B8',
    },
    activeDiffBtnText: {
        color: '#FFFFFF',
    },
    startBtn: {
        backgroundColor: '#86ACE3',
        height: 60,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 6,
        shadowColor: '#86ACE3',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.25,
        shadowRadius: 12,
    },
    startBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1.2,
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

export default RandomPracticeScreen;
