import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { ChevronLeft, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, Clock, Zap, Target, TrendingUp, AlertTriangle } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const DetailedAnalysisScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [activeTab, setActiveTab] = useState('SUBJECT');

    const tabs = ['SUBJECT', 'TIME', 'MCQ'];

    const renderSubjectTab = () => (
        <View style={styles.tabContent}>
            {[
                { name: 'Anatomy', attempted: 450, correct: 382, incorrect: 68, accuracy: 85, color: '#10B981' },
                { name: 'Physiology', attempted: 380, correct: 274, incorrect: 106, accuracy: 72, color: '#7FA6E8' },
                { name: 'Pathology', attempted: 520, correct: 478, incorrect: 42, accuracy: 92, color: '#10B981' },
                { name: 'Pharmacology', attempted: 310, correct: 170, incorrect: 140, accuracy: 55, color: '#EF4444', gap: true },
            ].map((item, index) => (
                <View key={index} style={styles.subjectCard}>
                    <View style={styles.cardHeaderRow}>
                        <View>
                            <Text style={styles.subjectNameText}>{item.name}</Text>
                            <Text style={styles.attemptedText}>{item.attempted} MCQS ATTEMPTED</Text>
                        </View>
                        <View style={styles.accuracyGroup}>
                            <Text style={[styles.accuracyPercent, { color: item.accuracy > 80 ? '#10B981' : item.accuracy > 60 ? '#7FA6E8' : '#EF4444' }]}>{item.accuracy}%</Text>
                            <Text style={styles.accuracyLabel}>ACCURACY</Text>
                        </View>
                    </View>

                    <View style={styles.statsDetailRow}>
                        <Text style={styles.correctText}>{item.correct} CORRECT</Text>
                        <Text style={styles.incorrectText}>{item.incorrect} INCORRECT</Text>
                    </View>

                    <View style={styles.progressBarBg}>
                        <View style={[styles.progressBarFill, { width: `${item.accuracy}%`, backgroundColor: item.accuracy > 80 ? '#10B981' : item.accuracy > 60 ? '#10B981' : '#10B981', opacity: 1 }]} />
                        <View style={[styles.progressBarIncorrect, { width: `${100 - item.accuracy}%`, backgroundColor: '#EF4444' }]} />
                    </View>

                    {item.gap && (
                        <View style={styles.gapWarning}>
                            <AlertTriangle color="#EF4444" size={14} />
                            <Text style={styles.gapWarningText}>CRITICAL GAP DETECTED</Text>
                        </View>
                    )}
                </View>
            ))}
        </View>
    );

    const renderTimeTab = () => (
        <View style={styles.tabContent}>
            <View style={styles.timeStatsRow}>
                <View style={styles.timeStatBox}>
                    <Text style={styles.timeLabelSmall}>AVG TIME / Q</Text>
                    <Text style={styles.timeValueLarge}>42s</Text>
                </View>
                <View style={styles.timeStatBox}>
                    <Text style={styles.timeLabelSmall}>TOTAL MOCK TIME</Text>
                    <Text style={styles.timeValueLarge}>18h 45m</Text>
                </View>
            </View>

            <View style={styles.efficiencyCard}>
                <Text style={styles.efficiencyTitle}>MOCK EFFICIENCY</Text>
                <View style={styles.efficiencyRow}>
                    <View style={styles.effBox}>
                        <Text style={styles.effLabelGreen}>FASTEST MOCK</Text>
                        <Text style={styles.effValue}>38m</Text>
                    </View>
                    <View style={styles.effSeparator} />
                    <View style={styles.effBox}>
                        <Text style={styles.effLabelRed}>SLOWEST MOCK</Text>
                        <Text style={styles.effValue}>52m</Text>
                    </View>
                </View>
            </View>

            <View style={styles.chartCard}>
                <View style={styles.chartHeader}>
                    <Text style={styles.chartTitle}>SPEED TREND (S/Q)</Text>
                    <Text style={styles.trendText}>+12% FASTER</Text>
                </View>
                {/* Dummy Line Chart */}
                <View style={styles.trendChartArea}>
                    <View style={styles.linePath} />
                    {[30, 50, 70, 90, 110].map((pos, i) => (
                        <View key={pos} style={[styles.chartDot, { left: `${pos}%`, bottom: 120 - (i * 15) }]} />
                    ))}
                </View>
                <View style={styles.chartXLabels}>
                    <Text style={styles.xLabel}>T1</Text>
                    <Text style={styles.xLabel}>T2</Text>
                    <Text style={styles.xLabel}>T3</Text>
                    <Text style={styles.xLabel}>T4</Text>
                    <Text style={styles.xLabel}>T5</Text>
                </View>
            </View>

            <View style={styles.pressureCard}>
                <View style={styles.pressureMainRow}>
                    <View>
                        <Text style={styles.pressureLabel}>TIME PRESSURE SCORE</Text>
                        <Text style={styles.pressureValue}>82</Text>
                    </View>
                    <View style={styles.pressureIconBox}>
                        <Clock color="#FFFFFF" size={24} />
                    </View>
                </View>
                <Text style={styles.pressureDesc}>You are maintaining optimal speed in 82% of clinical scenarios.</Text>
            </View>
        </View>
    );

    const renderMcqTab = () => (
        <View style={styles.tabContent}>
            {[
                { level: 'Easy', attempted: 120, accuracy: 85, correct: 102, incorrect: 18, color: '#10B981' },
                { level: 'Moderate', attempted: 95, accuracy: 72, correct: 68, incorrect: 27, color: '#F59E0B' },
                { level: 'Hard', attempted: 60, accuracy: 48, correct: 29, incorrect: 31, color: '#EF4444' },
            ].map((item, index) => (
                <View key={index} style={styles.mcqLevelCard}>
                    <View style={styles.mcqCardTop}>
                        <View>
                            <Text style={styles.mcqLevelName}>{item.level}</Text>
                            <Text style={styles.mcqAttemptedSmall}>ATTEMPTED: {item.attempted}</Text>
                        </View>
                        <View style={styles.mcqAccuracyGroup}>
                            <Text style={[styles.mcqAccuracyPercent, { color: item.color }]}>{item.accuracy}%</Text>
                            <Text style={styles.mcqAccuracyLabel}>ACCURACY</Text>
                        </View>
                    </View>
                    <View style={styles.mcqProgressBarContainer}>
                        <View style={[styles.mcqProgressBarFill, { width: `${item.accuracy}%`, backgroundColor: item.color }]} />
                        <View style={styles.mcqProgressBarEmpty} />
                    </View>
                    <View style={styles.mcqStatBoxRow}>
                        <View style={styles.mcqStatLittleBox}>
                            <Text style={styles.mcqStatLittleLabel}>CORRECT</Text>
                            <Text style={styles.mcqStatLittleValue}>{item.correct}</Text>
                        </View>
                        <View style={styles.mcqStatLittleBox}>
                            <Text style={styles.mcqStatLittleLabel}>INCORRECT</Text>
                            <Text style={styles.mcqStatLittleValue}>{item.incorrect}</Text>
                        </View>
                    </View>
                </View>
            ))}

            <View style={styles.distributionCard}>
                <Text style={styles.distTitle}>ATTEMPT DISTRIBUTION</Text>
                <View style={styles.donutContainer}>
                    {/* Simple Donut Representation */}
                    <View style={styles.donutRing}>
                        <View style={styles.donutSegment1} />
                        <View style={styles.donutSegment2} />
                        <View style={styles.donutSegment3} />
                        <View style={styles.donutHole} />
                    </View>
                </View>
                <View style={styles.distLegend}>
                    <View style={styles.legendItem}><View style={[styles.dotSmall, { backgroundColor: '#10B981' }]} /><Text style={styles.legendText}>EASY</Text></View>
                    <View style={styles.legendItem}><View style={[styles.dotSmall, { backgroundColor: '#F59E0B' }]} /><Text style={styles.legendText}>MODERATE</Text></View>
                    <View style={styles.legendItem}><View style={[styles.dotSmall, { backgroundColor: '#EF4444' }]} /><Text style={styles.legendText}>HARD</Text></View>
                </View>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#7FA6E8" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <View style={styles.titleGroup}>
                    <Text style={styles.detailedText}>Detailed</Text>
                    <Text style={styles.analysisText}>Analysis</Text>
                </View>
            </View>

            {/* Custom Tab Bar */}
            <View style={styles.tabBarWrapper}>
                <View style={styles.tabBarMain}>
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tabButton, activeTab === tab && styles.tabButtonActive]}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text style={[styles.tabButtonText, activeTab === tab && styles.tabButtonTextActive]}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </View>
            </View>

            <ScrollView
                style={styles.contentScroll}
                contentContainerStyle={styles.scrollPadding}
                showsVerticalScrollIndicator={false}
            >
                {activeTab === 'SUBJECT' && renderSubjectTab()}
                {activeTab === 'TIME' && renderTimeTab()}
                {activeTab === 'MCQ' && renderMcqTab()}

                <View style={{ height: 100 }} />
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
                    <CheckSquare color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>PRACTICE</Text>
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
        paddingHorizontal: 24,
        paddingTop: 20,
    },
    backBtn: {
        marginBottom: 20,
    },
    titleGroup: {
        marginBottom: 25,
    },
    detailedText: {
        fontSize: 34,
        fontWeight: '300',
        color: '#1E293B',
    },
    analysisText: {
        fontSize: 42,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -10,
    },
    tabBarWrapper: {
        paddingHorizontal: 24,
        marginBottom: 25,
    },
    tabBarMain: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 6,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    tabButton: {
        flex: 1,
        height: 48,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
    },
    tabButtonActive: {
        backgroundColor: '#7FA6E8',
    },
    tabButtonText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#64748B',
        letterSpacing: 1,
    },
    tabButtonTextActive: {
        color: '#FFFFFF',
    },
    contentScroll: {
        flex: 1,
    },
    scrollPadding: {
        paddingHorizontal: 24,
    },
    tabContent: {
        flex: 1,
    },
    // Subject Tab Styles
    subjectCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        padding: 24,
        marginBottom: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 15,
    },
    cardHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 20,
    },
    subjectNameText: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
    },
    attemptedText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.5,
        marginTop: 4,
    },
    accuracyGroup: {
        alignItems: 'flex-end',
    },
    accuracyPercent: {
        fontSize: 28,
        fontWeight: '900',
    },
    accuracyLabel: {
        fontSize: 8,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
    },
    statsDetailRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 12,
    },
    correctText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#10B981',
    },
    incorrectText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#EF4444',
    },
    progressBarBg: {
        height: 10,
        backgroundColor: '#F1F5F9',
        borderRadius: 5,
        width: '100%',
        flexDirection: 'row',
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
    },
    progressBarIncorrect: {
        height: '100%',
    },
    gapWarning: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 15,
    },
    gapWarningText: {
        fontSize: 9,
        fontWeight: '900',
        color: '#EF4444',
        marginLeft: 6,
        letterSpacing: 0.5,
    },
    // Time Tab Styles
    timeStatsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    timeStatBox: {
        flex: 0.48,
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        padding: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        alignItems: 'center',
    },
    timeLabelSmall: {
        fontSize: 9,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
        marginBottom: 8,
        textAlign: 'center',
    },
    timeValueLarge: {
        fontSize: 26,
        fontWeight: '900',
        color: '#1E293B',
    },
    efficiencyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        padding: 24,
        marginBottom: 20,
        elevation: 3,
    },
    efficiencyTitle: {
        fontSize: 11,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
        marginBottom: 20,
    },
    efficiencyRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    effBox: {
        flex: 1,
    },
    effLabelGreen: {
        fontSize: 8,
        fontWeight: '900',
        color: '#10B981',
        letterSpacing: 0.5,
        marginBottom: 5,
    },
    effLabelRed: {
        fontSize: 8,
        fontWeight: '900',
        color: '#EF4444',
        letterSpacing: 0.5,
        marginBottom: 5,
    },
    effValue: {
        fontSize: 24,
        fontWeight: '900',
        color: '#1E293B',
    },
    effSeparator: {
        width: 1,
        height: 40,
        backgroundColor: '#F1F5F9',
        marginHorizontal: 15,
    },
    chartCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 25,
        marginBottom: 20,
        elevation: 4,
    },
    chartHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    chartTitle: {
        fontSize: 11,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
    },
    trendText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#10B981',
    },
    trendChartArea: {
        height: 150,
        position: 'relative',
        justifyContent: 'center',
    },
    linePath: {
        position: 'absolute',
        left: '10%',
        right: '10%',
        height: 2,
        backgroundColor: '#7FA6E8',
        top: '50%',
        transform: [{ rotate: '-15deg' }],
        opacity: 0.3,
    },
    chartDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#7FA6E8',
        position: 'absolute',
    },
    chartXLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: '10%',
        marginTop: 20,
    },
    xLabel: {
        fontSize: 8,
        fontWeight: '900',
        color: '#94A3B8',
    },
    pressureCard: {
        backgroundColor: '#86ACE3',
        borderRadius: 35,
        padding: 30,
        marginBottom: 20,
    },
    pressureMainRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    pressureLabel: {
        fontSize: 9,
        fontWeight: '900',
        color: '#FFFFFF',
        opacity: 0.8,
        letterSpacing: 1,
    },
    pressureValue: {
        fontSize: 48,
        fontWeight: '900',
        color: '#FFFFFF',
    },
    pressureIconBox: {
        width: 60,
        height: 60,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.2)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    pressureDesc: {
        fontSize: 12,
        color: '#FFFFFF',
        fontWeight: '600',
        lineHeight: 18,
        opacity: 0.9,
    },
    // MCQ Tab Styles
    mcqLevelCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 24,
        marginBottom: 20,
        elevation: 4,
    },
    mcqCardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 15,
    },
    mcqLevelName: {
        fontSize: 24,
        fontWeight: '900',
        color: '#1E293B',
    },
    mcqAttemptedSmall: {
        fontSize: 8,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
        marginTop: 2,
    },
    mcqAccuracyGroup: {
        alignItems: 'flex-end',
    },
    mcqAccuracyPercent: {
        fontSize: 26,
        fontWeight: '900',
    },
    mcqAccuracyLabel: {
        fontSize: 7,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
    },
    mcqProgressBarContainer: {
        height: 8,
        backgroundColor: '#F1F5F9',
        borderRadius: 4,
        marginBottom: 20,
        overflow: 'hidden',
    },
    mcqProgressBarFill: {
        height: '100%',
    },
    mcqProgressBarEmpty: {
        flex: 1,
        backgroundColor: '#F1F5F9',
    },
    mcqStatBoxRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    mcqStatLittleBox: {
        flex: 0.48,
        backgroundColor: '#F8F9FF',
        borderRadius: 15,
        padding: 12,
        alignItems: 'center',
    },
    mcqStatLittleLabel: {
        fontSize: 7,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.5,
        marginBottom: 4,
    },
    mcqStatLittleValue: {
        fontSize: 16,
        fontWeight: '900',
        color: '#1E293B',
    },
    distributionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        marginBottom: 20,
        alignItems: 'center',
        elevation: 4,
    },
    distTitle: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
        marginBottom: 30,
    },
    donutContainer: {
        width: 160,
        height: 160,
        marginBottom: 30,
    },
    donutRing: {
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 20,
        borderColor: '#10B981',
        position: 'relative',
        transform: [{ rotate: '-45deg' }],
    },
    donutSegment1: {
        position: 'absolute',
        top: -20,
        left: -20,
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 20,
        borderColor: 'transparent',
        borderTopColor: '#EF4444',
        transform: [{ rotate: '45deg' }],
    },
    donutSegment2: {
        position: 'absolute',
        top: -20,
        left: -20,
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 20,
        borderColor: 'transparent',
        borderLeftColor: '#F59E0B',
        transform: [{ rotate: '30deg' }],
    },
    donutSegment3: {
        position: 'absolute',
        top: -20,
        left: -20,
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 20,
        borderColor: 'transparent',
        borderBottomColor: '#10B981',
        transform: [{ rotate: '60deg' }],
    },
    donutHole: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#FFFFFF',
        position: 'absolute',
        top: 0,
        left: 0,
        margin: 0,
    },
    distLegend: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
    },
    legendItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    dotSmall: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 8,
    },
    legendText: {
        fontSize: 8,
        fontWeight: '900',
        color: '#94A3B8',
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
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
    },
    footerItem: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    footerText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 5,
        opacity: 0.6,
    },
    footerTextActive: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 5,
    },
});

export default DetailedAnalysisScreen;
