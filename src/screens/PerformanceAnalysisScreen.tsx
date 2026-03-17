import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { ChevronLeft, Cpu, BarChart3, TrendingUp, Search, Home as HomeIcon, Antenna, CheckSquare, Bot, ChevronRight, CheckCircle2, AlertCircle, Sparkles, Zap } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const PerformanceAnalysisScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [selectedTab, setSelectedTab] = useState('30 DAYS');

    const tabs = ['7 DAYS', '30 DAYS', 'ALL TIME'];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#7FA6E8" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <View style={styles.titleContainer}>
                    <Text style={styles.yourText}>Your</Text>
                    <Text style={styles.performanceText}>Performance</Text>
                </View>
            </View>

            {/* Content */}
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Tabs */}
                <View style={styles.tabContainer}>
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tab, selectedTab === tab && styles.activeTab]}
                            onPress={() => setSelectedTab(tab)}
                        >
                            <Text style={[styles.tabText, selectedTab === tab && styles.activeTabText]}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Adaptive Mastery Card */}
                <View style={styles.masteryCard}>
                    <View style={styles.masteryHeader}>
                        <View style={styles.iconContainer}>
                            <Cpu color="#7FA6E8" size={24} />
                        </View>
                        <View style={styles.masteryTitleGroup}>
                            <Text style={styles.masteryTitle}>ADAPTIVE MASTERY</Text>
                            <Text style={styles.masterySubtitle}>AI-DRIVEN PROGRESSION</Text>
                        </View>
                        <View style={styles.skillIndexGroup}>
                            <Text style={styles.skillIndexLabel}>SKILL INDEX</Text>
                            <Text style={styles.skillIndexValue}>842</Text>
                        </View>
                    </View>

                    {/* Dummy Chart Area */}
                    <View style={styles.chartArea}>
                        <View style={styles.chartLineContainer}>
                            <View style={[styles.dot, { bottom: 30, left: '5%' }]} />
                            <View style={[styles.dot, { bottom: 50, left: '25%' }]} />
                            <View style={[styles.dot, { bottom: 65, left: '45%' }]} />
                            <View style={[styles.dot, { bottom: 85, left: '65%' }]} />
                            <View style={[styles.dot, { bottom: 110, left: '85%' }]} />
                            <View style={[styles.dot, { bottom: 125, left: '95%' }]} />
                        </View>
                        <View style={styles.chartLabels}>
                            <Text style={styles.chartLabelText}>Tue</Text>
                            <Text style={styles.chartLabelText}>Wed</Text>
                            <Text style={styles.chartLabelText}>Thu</Text>
                            <Text style={styles.chartLabelText}>Fri</Text>
                            <Text style={styles.chartLabelText}>Sat</Text>
                        </View>
                    </View>

                    <View style={styles.metricsRow}>
                        <View style={styles.metricBox}>
                            <Text style={styles.metricLabel}>CURRENT LEVEL</Text>
                            <View style={styles.levelRow}>
                                <Text style={styles.levelValue}>Level 4</Text>
                                <View style={styles.clinicalTag}>
                                    <Text style={styles.clinicalTagText}>CLINICAL</Text>
                                </View>
                            </View>
                        </View>
                        <View style={styles.metricBox}>
                            <Text style={styles.metricLabel}>MODE TREND</Text>
                            <View style={styles.trendRow}>
                                <TrendingUp color="#10B981" size={20} />
                                <Text style={styles.trendValue}>Challenge</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Detailed Analysis Button/Link */}
                <TouchableOpacity
                    style={styles.detailedAnalysisLinkCard}
                    onPress={() => navigation.navigate('DetailedAnalysis')}
                >
                    <View style={styles.linkIconContainer}>
                        <Search color="#7FA6E8" size={24} />
                    </View>
                    <View style={styles.linkTextGroup}>
                        <Text style={styles.linkTitle}>DETAILED ANALYSIS</Text>
                        <Text style={styles.linkSubtitle}>SUBJECT, TIME & MCQ INSIGHTS</Text>
                    </View>
                    <ChevronRight color="#CBD5E1" size={24} />
                </TouchableOpacity>

                {/* --- DETAILED ANALYSIS SECTIONS --- */}

                {/* Global Stats Card */}
                <View style={[styles.globalStatsCard, { marginTop: 10 }]}>
                    <View style={styles.statsMainRow}>
                        <View style={styles.statBox}>
                            <Text style={styles.statLabelMain}>GLOBAL RANK</Text>
                            <Text style={styles.statValueMainLarge}>#1,242</Text>
                            <View style={styles.rankChangeRow}>
                                <TrendingUp color="#10B981" size={12} />
                                <Text style={styles.rankChangeText}>124 Up</Text>
                            </View>
                        </View>
                        <View style={styles.separatorVertical} />
                        <View style={styles.statBox}>
                            <Text style={styles.statLabelMain}>PERCENTILE</Text>
                            <Text style={styles.statValueBlueLarge}>98.4%</Text>
                            <Text style={styles.tierTextLabel}>ELITE TIER</Text>
                        </View>
                    </View>
                    <View style={styles.masteryProgressSection}>
                        <Text style={styles.masteryLabelSmall}>MASTERY PROGRESS</Text>
                        <View style={styles.progressBarContainer}>
                            <View style={styles.progressBarFill} />
                        </View>
                        <Text style={styles.topPercentTextRight}>TOP 1.6%</Text>
                    </View>
                </View>

                {/* Subject Accuracy Card */}
                <View style={styles.subjectAccuracyCard}>
                    <View style={styles.subjectCardHeader}>
                        <Text style={styles.subjectCardHeaderTitle}>SUBJECT ACCURACY</Text>
                        <BarChart3 color="#1E293B" size={20} />
                    </View>

                    <View style={styles.accuracyGridList}>
                        {[
                            { name: 'Anatomy', val: '80%', color: '#3ABFF8' },
                            { name: 'Physiology', val: '70%', color: '#3ABFF8' },
                            { name: 'Biochemistry', val: '65%', color: '#F87171' },
                            { name: 'Pathology', val: '85%', color: '#3ABFF8' },
                            { name: 'Pharmacology', val: '55%', color: '#F87171' },
                        ].map((item, index) => (
                            <View key={index} style={styles.accuracyRowItem}>
                                <Text style={styles.subjectLabelText}>{item.name}</Text>
                                <View style={styles.barBackgroundContainer}>
                                    <View style={[styles.barFillColor, { width: item.val as any, backgroundColor: item.color }]} />
                                </View>
                            </View>
                        ))}
                    </View>
                </View>

                {/* Key Strengths */}
                <View style={styles.sectionHeaderRow}>
                    <View style={styles.strengthCircleIcon}>
                        <CheckCircle2 color="#7FA6E8" size={16} fill="#7FA6E8" strokeWidth={0} />
                    </View>
                    <Text style={styles.sectionTitleLabel}>KEY STRENGTHS</Text>
                </View>
                <View style={styles.flatListCard}>
                    <View style={styles.listRowItem}>
                        <Text style={styles.listRowMainText}>Neuroanatomy</Text>
                        <Text style={styles.listRowTagText}>ANATOMY</Text>
                    </View>
                    <View style={styles.rowItemDivider} />
                    <View style={styles.listRowItem}>
                        <Text style={styles.listRowMainText}>General Pathology</Text>
                        <Text style={styles.listRowTagText}>PATHOLOGY</Text>
                    </View>
                </View>

                {/* Critical Gaps */}
                <View style={styles.sectionHeaderGapRow}>
                    <View style={styles.gapIconCircleBox}>
                        <AlertCircle color="#EF4444" size={16} fill="#EF4444" strokeWidth={0} />
                    </View>
                    <Text style={styles.sectionTitleGapLabel}>CRITICAL GAPS</Text>
                </View>
                <View style={styles.listCardGapContainer}>
                    <View style={styles.listRowGapItem}>
                        <View>
                            <Text style={styles.listRowMainText}>Antiviral Drugs</Text>
                            <Text style={styles.listRowTagGapText}>PHARMACOLOGY</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.syncBtnAction}
                            onPress={() => navigation.navigate('PracticeHub')}
                        >
                            <Text style={styles.syncBtnActionText}>SYNC NOW</Text>
                        </TouchableOpacity>
                    </View>
                    <View style={styles.rowItemDivider} />
                    <View style={styles.listRowGapItem}>
                        <View>
                            <Text style={styles.listRowMainText}>Enzyme Kinetics</Text>
                            <Text style={styles.listRowTagGapText}>BIOCHEMISTRY</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.syncBtnAction}
                            onPress={() => navigation.navigate('PracticeHub')}
                        >
                            <Text style={styles.syncBtnActionText}>SYNC NOW</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Smart Strategy */}
                <View style={styles.strategyWideCard}>
                    <View style={styles.strategyTopRow}>
                        <View style={styles.strategyIconBgCircle}>
                            <Sparkles color="#7FA6E8" size={24} />
                        </View>
                        <Text style={styles.strategyMainTitle}>Smart Strategy</Text>
                    </View>
                    <Text style={styles.strategyDescriptionText}>
                        Your high scores in <Text style={styles.blueHighlight}>Anatomy</Text> and <Text style={styles.blueHighlight}>Pathology</Text> are carrying your rank, but <Text style={styles.redHighlight}>Pharmacology</Text> lag is preventing a Top 500 entry. Focus on ANS clinical cases today.
                    </Text>
                    <TouchableOpacity
                        style={styles.optimizeGridBtn}
                        onPress={() => navigation.navigate('DailyStudyPlan')}
                    >
                        <Text style={styles.optimizeGridBtnText}>OPTIMIZE DAILY PLAN</Text>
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
                    <CheckSquare color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>PRACTICE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('AICore')}>
                    <Bot color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>AI CORE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('StudyTracker')}>
                    <View style={styles.activeFooterCircle}>
                        <BarChart3 color="#7FA6E8" size={24} />
                    </View>
                    <Text style={styles.footerTextActive}>TRACKER</Text>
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
        paddingBottom: 20,
    },
    backBtn: {
        marginBottom: 20,
    },
    titleContainer: {
        marginBottom: 20,
    },
    yourText: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
    },
    performanceText: {
        fontSize: 40,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -10,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
    },
    tabContainer: {
        flexDirection: 'row',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 5,
        marginBottom: 25,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
    },
    tab: {
        flex: 1,
        height: 45,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 15,
    },
    activeTab: {
        backgroundColor: '#7FA6E8',
    },
    tabText: {
        fontSize: 11,
        fontWeight: '800',
        color: '#64748B',
        letterSpacing: 1,
    },
    activeTabText: {
        color: '#FFFFFF',
    },
    masteryCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 25,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        marginBottom: 25,
    },
    masteryHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 30,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 15,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    masteryTitleGroup: {
        flex: 1,
    },
    masteryTitle: {
        fontSize: 13,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
    },
    masterySubtitle: {
        fontSize: 10,
        color: '#94A3B8',
        fontWeight: '700',
        marginTop: 2,
    },
    skillIndexGroup: {
        alignItems: 'flex-end',
    },
    skillIndexLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
    },
    skillIndexValue: {
        fontSize: 28,
        fontWeight: '900',
        color: '#7FA6E8',
        marginTop: 2,
    },
    chartArea: {
        height: 180,
        marginBottom: 30,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
        borderStyle: 'dashed',
    },
    chartLineContainer: {
        flex: 1,
        position: 'relative',
    },
    dot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#7FA6E8',
        position: 'absolute',
    },
    chartLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingTop: 15,
    },
    chartLabelText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
    },
    metricsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    metricBox: {
        flex: 0.48,
        backgroundColor: '#F8FAFF',
        borderRadius: 20,
        padding: 15,
    },
    metricLabel: {
        fontSize: 9,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
        marginBottom: 8,
    },
    levelRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    levelValue: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    clinicalTag: {
        backgroundColor: '#E0F2FE',
        paddingHorizontal: 8,
        paddingVertical: 3,
        borderRadius: 8,
        marginLeft: 8,
    },
    clinicalTagText: {
        fontSize: 7,
        fontWeight: '900',
        color: '#0284C7',
    },
    trendRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    trendValue: {
        fontSize: 18,
        fontWeight: '900',
        color: '#1E293B',
        marginLeft: 8,
    },
    detailedAnalysisLinkCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 25,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    linkIconContainer: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    linkTextGroup: {
        flex: 1,
    },
    linkTitle: {
        fontSize: 14,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 0.5,
    },
    linkSubtitle: {
        fontSize: 10,
        fontWeight: '700',
        color: '#94A3B8',
        marginTop: 2,
    },
    // --- Styles for moved sections ---
    globalStatsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 25,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        marginBottom: 25,
    },
    statsMainRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 25,
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
    },
    separatorVertical: {
        width: 1,
        height: 60,
        backgroundColor: '#F1F5F9',
    },
    statLabelMain: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
        marginBottom: 8,
    },
    statValueMainLarge: {
        fontSize: 32,
        fontWeight: '900',
        color: '#1E293B',
    },
    statValueBlueLarge: {
        fontSize: 32,
        fontWeight: '900',
        color: '#7FA6E8',
    },
    rankChangeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 5,
    },
    rankChangeText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#10B981',
        marginLeft: 4,
    },
    tierTextLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
        marginTop: 5,
    },
    masteryProgressSection: {
        paddingTop: 10,
    },
    masteryLabelSmall: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
        marginBottom: 10,
    },
    progressBarContainer: {
        height: 8,
        backgroundColor: '#F0F7FF',
        borderRadius: 4,
        width: '100%',
        marginBottom: 8,
    },
    progressBarFill: {
        height: '100%',
        backgroundColor: '#7FA6E8',
        width: '85%',
        borderRadius: 4,
    },
    topPercentTextRight: {
        alignSelf: 'flex-end',
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
    },
    subjectAccuracyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 25,
        elevation: 3,
        marginBottom: 25,
    },
    subjectCardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },
    subjectCardHeaderTitle: {
        fontSize: 13,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
    },
    accuracyGridList: {
        gap: 20,
    },
    accuracyRowItem: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    subjectLabelText: {
        width: 100,
        fontSize: 12,
        fontWeight: '700',
        color: '#64748B',
    },
    barBackgroundContainer: {
        flex: 1,
        height: 20,
        backgroundColor: '#F8FAFF',
        borderRadius: 10,
        overflow: 'hidden',
    },
    barFillColor: {
        flex: 1,
        borderRadius: 10,
    },
    sectionHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    strengthCircleIcon: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    sectionTitleLabel: {
        fontSize: 11,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1.5,
    },
    flatListCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        paddingVertical: 10,
        elevation: 2,
        marginBottom: 25,
    },
    listRowItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
    },
    listRowMainText: {
        fontSize: 15,
        fontWeight: '800',
        color: '#1E293B',
    },
    listRowTagText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
    },
    rowItemDivider: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginHorizontal: 20,
    },
    sectionHeaderGapRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    gapIconCircleBox: {
        width: 28,
        height: 28,
        borderRadius: 8,
        backgroundColor: '#FEF2F2',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    sectionTitleGapLabel: {
        fontSize: 11,
        fontWeight: '900',
        color: '#EF4444',
        letterSpacing: 1.5,
    },
    listCardGapContainer: {
        backgroundColor: '#FEF2F2',
        borderRadius: 30,
        paddingVertical: 10,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: '#FEE2E2',
    },
    listRowGapItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 25,
        paddingVertical: 20,
    },
    listRowTagGapText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#B91C1C',
        letterSpacing: 1,
        marginTop: 4,
    },
    syncBtnAction: {
        backgroundColor: '#F87171',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 12,
        elevation: 2,
    },
    syncBtnActionText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    strategyWideCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        marginBottom: 25,
    },
    strategyTopRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 25,
    },
    strategyIconBgCircle: {
        width: 55,
        height: 55,
        borderRadius: 18,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 18,
    },
    strategyMainTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
    },
    strategyDescriptionText: {
        fontSize: 16,
        color: '#64748B',
        lineHeight: 26,
        fontWeight: '600',
        marginBottom: 35,
    },
    blueHighlight: {
        color: '#7FA6E8',
    },
    redHighlight: {
        color: '#F87171',
    },
    optimizeGridBtn: {
        backgroundColor: '#86ACE3',
        height: 65,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
    },
    optimizeGridBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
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
    activeFooterCircle: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: -30,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 5,
    },
});

export default PerformanceAnalysisScreen;
