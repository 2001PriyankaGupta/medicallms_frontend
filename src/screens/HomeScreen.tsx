import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { Bell, Menu, Trophy, ChevronRight, AlertTriangle, Lightbulb, Radio, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, Zap, Cpu, Video } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const HomeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#7FA6E8" />

            {/* Header matching Image 2 with adjusted icon placement */}
            <View style={styles.headerContainer}>
                <View style={styles.headerLeft}>
                    <Text style={styles.readyText}>READY ,</Text>
                    <Text style={styles.aspirantText}>DR. ASPIRANT</Text>
                </View>
                <View style={styles.headerRight}>
                    <TouchableOpacity
                        style={styles.headerIconCircle}
                        onPress={() => navigation.navigate('Notifications')}
                    >
                        <Bell color="#7FA6E8" size={22} fill="#7FA6E8" opacity={0.3} />
                        <View style={styles.notifBadge}>
                            <Text style={styles.notifBadgeText}>2</Text>
                        </View>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.headerIconCircle, { marginLeft: 12 }]}
                        onPress={() => navigation.navigate('SideMenu')}
                    >
                        <Menu color="#7FA6E8" size={24} />
                    </TouchableOpacity>
                </View>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.contentContainer}
                showsVerticalScrollIndicator={false}
            >
                {/* Daily Challenge Header matching Image 2 */}
                <View style={[styles.sectionHeader, { marginTop: 10 }]}>
                    <Text style={styles.sectionTitle}>DAILY CHALLENGE</Text>
                    <View style={styles.attemptedTag}>
                        <Text style={styles.attemptedText}>ATTEMPTED</Text>
                    </View>
                </View>

                {/* Daily Challenge Card */}
                <View style={styles.dailyChallengeCard}>
                    <View style={styles.cardMainRow}>
                        <View style={styles.trophyContainer}>
                            <View style={styles.blueIconBox}>
                                <Trophy color="#7FA6E8" size={32} />
                            </View>
                        </View>
                        <View style={styles.cardContent}>
                            <Text style={styles.cardTitle}>Daily Challenge</Text>
                            <Text style={styles.cardSubtitle}>1 Question. 1 Chance. Climb the Leaderboard.</Text>
                        </View>
                    </View>

                    <View style={styles.statsSeparator} />

                    <View style={styles.statsRow}>
                        <View style={styles.statGroup}>
                            <Text style={styles.statLabel}>YOUR RANK</Text>
                            <Text style={styles.statValueBlue}>#12</Text>
                        </View>
                        <View style={styles.statGroup}>
                            <Text style={styles.statLabel}>TOP SCORE</Text>
                            <Text style={styles.statValueBold}>240 pts</Text>
                        </View>
                        <TouchableOpacity
                            style={styles.viewResultBtn}
                            onPress={() => navigation.navigate('DailyChallenge')}
                        >
                            <Text style={styles.viewResultText}>VIEW RESULT</Text>
                        </TouchableOpacity>
                    </View>

                    <View style={styles.scholarshipResetBar}>
                        <Text style={styles.resetTextSmall}>NEXT SCHOLARSHIP RESET: 4 DAYS</Text>
                        <View style={styles.avatarGroup}>
                            <View style={[styles.miniAvatar, { backgroundColor: '#E2E8F0' }]} />
                            <View style={[styles.miniAvatar, { backgroundColor: '#CBD5E1', marginLeft: -8 }]} />
                            <View style={[styles.miniAvatar, { backgroundColor: '#94A3B8', marginLeft: -8 }]} />
                        </View>
                    </View>
                </View>

                {/* Neural Gap Card */}
                <TouchableOpacity style={styles.neuralGapCard}>
                    <View style={styles.alertIconBg}>
                        <AlertTriangle color="#F87171" size={20} />
                    </View>
                    <View style={styles.alertContent}>
                        <Text style={styles.alertLabel}>NEURAL GAP DETECTED</Text>
                        <Text style={styles.alertValue}>Focused Improvement Recommended</Text>
                    </View>
                    <ChevronRight color="#CBD5E1" size={20} />
                </TouchableOpacity>

                {/* Card 2: Performance Analysis */}
                <View style={[styles.sectionHeader, { marginTop: 15 }]}>
                    <Text style={styles.sectionTitle}>PERFORMANCE ANALYSIS</Text>
                </View>
                <TouchableOpacity
                    style={styles.analysisCard}
                    onPress={() => navigation.navigate('PerformanceAnalysis')}
                >
                    <View style={styles.analysisMainRow}>
                        <View style={styles.analysisStatBox}>
                            <Text style={styles.smallLabel}>MASTERY LEVEL</Text>
                            <Text style={styles.masteryPercentage}>78%</Text>
                            <View style={styles.accelRow}>
                                <Zap color="#7FA6E8" size={12} fill="#7FA6E8" />
                                <Text style={styles.accelText}>ACCELERATING PREP</Text>
                            </View>
                        </View>
                        <View style={styles.analysisStatBox}>
                            <Text style={styles.smallLabel}>GLOBAL RANKING</Text>
                            <Text style={styles.globalRankValue}>#1,242</Text>
                            <Text style={styles.topPercentText}>TOP 2%</Text>
                        </View>
                    </View>

                    <View style={styles.graphContainer}>
                        <View style={[styles.barItem, { height: 12 }]} />
                        <View style={[styles.barItem, { height: 22 }]} />
                        <View style={[styles.barItem, { height: 16 }]} />
                        <View style={[styles.barItem, { height: 30 }]} />
                        <View style={[styles.barItem, { height: 24 }]} />
                        <View style={[styles.barItem, { height: 40, backgroundColor: '#7FA6E8' }]} />
                    </View>
                </TouchableOpacity>

                {/* Adaptive Routine */}
                <Text style={styles.sectionHeaderTitle}>ADAPTIVE ROUTINE</Text>
                <View style={styles.adaptiveCard}>
                    <View style={styles.adaptiveTop}>
                        <View style={styles.cpuIconBg}>
                            <Cpu color="#7FA6E8" size={28} />
                        </View>
                        <View style={styles.adaptiveTextGroup}>
                            <Text style={styles.adaptiveCardTitle}>Medpoint Synapse</Text>
                            <Text style={styles.adaptiveCardSubtitle}>Start your daily 4-step adaptive routine: MCQs, Booster, Images & Mock.</Text>
                        </View>
                    </View>
                    <TouchableOpacity
                        style={styles.startInitBtn}
                        onPress={() => navigation.navigate('AdaptiveRoutine')}
                    >
                        <Text style={styles.startInitBtnText}>START INITIALIZATION</Text>
                    </TouchableOpacity>
                </View>

                {/* Today Image */}
                <Text style={styles.sectionHeaderTitle}>TODAY IMAGE</Text>
                <View style={styles.todayImageCard}>
                    <View style={styles.imageWrapper}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000' }}
                            style={styles.mainImage}
                        />
                        <View style={styles.imageTagBox}>
                            <Text style={styles.imageTagText}>RADIOLOGY • HIGH YIELD</Text>
                        </View>
                    </View>
                    <View style={styles.imageInfo}>
                        <Text style={styles.imageInfoTitle}>Axial CT Brain: Hyperdense MCA Sign</Text>
                        <Text style={styles.imageInfoDesc}>72yo male presents with sudden left-sided hemiplegia....</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.viewCaseBtn}
                        onPress={() => navigation.navigate('TodayCase')}
                    >
                        <Text style={styles.viewCaseBtnText}>VIEW CASE</Text>
                    </TouchableOpacity>
                </View>

                {/* HIGH YIELD FLASH matching Image 1 */}
                <Text style={styles.sectionHeaderTitle}>HIGH YIELD FLASH</Text>
                <View style={styles.flashCard}>
                    <View style={styles.flashHeaderRow}>
                        <Text style={styles.flashHeaderTitle}>TODAY'S FLASH</Text>
                        <View style={styles.flashIconBox}>
                            <Zap color="#7FA6E8" size={16} fill="#7FA6E8" />
                        </View>
                    </View>
                    <Text style={styles.flashContent}>
                        Wernicke Encephalopathy is characterized by the classic triad: Ataxia, Ophthalmoplegia, and Confusion. It is caused by Thiamine (B1) deficiency, typically in chronic alcoholism. Remember: Administer Thiamine BEFORE Glucose to prevent worsening of the metabolic crisis.
                    </Text>
                    <View style={styles.flashFooterRow}>
                        <Text style={styles.flashTagText}>PHYSIOLOGY • NEURO</Text>
                        <TouchableOpacity
                            style={styles.readMoreBtn}
                            onPress={() => navigation.navigate('FlashCardDetail')}
                        >
                            <Text style={styles.readMoreText}>READ MORE</Text>
                            <ChevronRight color="#7FA6E8" size={14} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* LIVE STREAM matching Image 1 */}
                <Text style={styles.sectionHeaderTitle}>LIVE STREAM</Text>
                <View style={styles.liveStreamCard}>
                    <View style={styles.liveTopRow}>
                        <View style={styles.broadcastPill}>
                            <View style={styles.redDot} />
                            <Text style={styles.broadcastPillText}>BROADCAST</Text>
                        </View>
                        <TouchableOpacity style={styles.antennaIconCirle}>
                            <Antenna color="#7FA6E8" size={20} />
                        </TouchableOpacity>
                    </View>
                    <View style={styles.liveStreamDetails}>
                        <Text style={styles.liveStreamMainTitle}>Neuroanatomy Masterclass</Text>
                        <Text style={styles.liveStreamSubtitle}>Dr. Anand Sharma • 1.2k Connected</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.secureJoinBtn}
                        onPress={() => navigation.navigate('LiveSchedules')}
                    >
                        <Text style={styles.secureJoinBtnText}>SECURE JOIN</Text>
                    </TouchableOpacity>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Footer */}
            <View style={styles.footerNav}>
                <TouchableOpacity style={styles.footerItem}>
                    <View style={styles.activeFooterCircle}>
                        <HomeIcon color="#7FA6E8" size={24} />
                    </View>
                    <Text style={styles.footerItemLabelActive}>HOME</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('LiveSchedules')}>
                    <Antenna color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerItemLabel}>LIVE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('PracticeHub')}>
                    <CheckSquare color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerItemLabel}>PRACTICE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('AICore')}>
                    <Bot color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerItemLabel}>AI CORE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('StudyTracker')}>
                    <BarChart3 color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerItemLabel}>TRACKER</Text>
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
    headerContainer: {
        paddingHorizontal: 16,
        paddingTop: 15,
        paddingBottom: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
    },
    headerLeft: {
        flex: 1,
        justifyContent: 'center',
    },
    readyText: {
        fontSize: 30,
        fontWeight: '300',
        color: '#1E293B',
    },
    aspirantText: {
        fontSize: 38,
        fontWeight: '900',
        color: '#7FA6E8',
        marginTop: -8,
        letterSpacing: -1,
    },
    headerRight: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 10,
    },
    headerIconCircle: {
        width: 52,
        height: 52,
        borderRadius: 26,
        backgroundColor: '#F8FAFF',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    notifBadge: {
        position: 'absolute',
        top: 10,
        right: 10,
        backgroundColor: '#EF4444',
        width: 18,
        height: 18,
        borderRadius: 9,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    notifBadgeText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '900',
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        paddingHorizontal: 24,
        paddingBottom: 20,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    sectionTitle: {
        fontSize: 11,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1.5,
    },
    attemptedTag: {
        backgroundColor: '#DCFCE7',
        paddingHorizontal: 12,
        paddingVertical: 5,
        borderRadius: 12,
    },
    attemptedText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#16A34A',
    },
    dailyChallengeCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 22,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        marginBottom: 25,
    },
    cardMainRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    trophyContainer: {
        marginRight: 16,
    },
    blueIconBox: {
        width: 70,
        height: 70,
        borderRadius: 24,
        backgroundColor: '#F8FAFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
    },
    cardSubtitle: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 18,
        marginTop: 4,
    },
    statsSeparator: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: 20,
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    statGroup: {
        justifyContent: 'center',
    },
    statLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1,
        marginBottom: 4,
    },
    statValueBlue: {
        fontSize: 22,
        fontWeight: '900',
        color: '#7FA6E8',
    },
    statValueBold: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
    },
    viewResultBtn: {
        backgroundColor: '#7FA6E8',
        paddingHorizontal: 20,
        height: 55,
        borderRadius: 18,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: '#7FA6E8',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    viewResultText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    scholarshipResetBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: '#F8FAFF',
        padding: 15,
        borderRadius: 20,
    },
    resetTextSmall: {
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 0.5,
    },
    avatarGroup: {
        flexDirection: 'row',
    },
    miniAvatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: '#FFFFFF',
    },
    neuralGapCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 20,
        borderRadius: 30,
        marginBottom: 20,
        borderWidth: 1,
        borderColor: '#FEE2E2',
    },
    alertIconBg: {
        width: 48,
        height: 48,
        borderRadius: 15,
        backgroundColor: '#FEF2F2',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
    },
    alertContent: {
        flex: 1,
    },
    alertLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#EF4444',
        letterSpacing: 0.5,
    },
    alertValue: {
        fontSize: 14,
        fontWeight: '800',
        color: '#1E293B',
        marginTop: 2,
    },
    sectionHeaderTitle: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 2,
        marginTop: 25,
        marginBottom: 15,
        opacity: 0.7,
    },
    analysisCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 24,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.03,
        shadowRadius: 15,
        marginBottom: 10,
    },
    analysisMainRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    analysisStatBox: {
        flex: 1,
    },
    smallLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1,
    },
    masteryPercentage: {
        fontSize: 32,
        fontWeight: '900',
        color: '#1E293B',
        marginVertical: 5,
    },
    accelRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    accelText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#7FA6E8',
        marginLeft: 6,
    },
    globalRankValue: {
        fontSize: 32,
        fontWeight: '900',
        color: '#1E293B',
        marginVertical: 5,
    },
    topPercentText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
    },
    graphContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        marginTop: 30,
        height: 55,
        paddingHorizontal: 10,
    },
    barItem: {
        width: 38,
        backgroundColor: '#F1F5F9',
        borderRadius: 8,
    },
    adaptiveCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 22,
        elevation: 3,
        marginBottom: 10,
    },
    adaptiveTop: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    cpuIconBg: {
        width: 60,
        height: 60,
        borderRadius: 20,
        backgroundColor: '#F8FAFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 18,
    },
    adaptiveTextGroup: {
        flex: 1,
    },
    adaptiveCardTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    adaptiveCardSubtitle: {
        fontSize: 12,
        color: '#64748B',
        lineHeight: 18,
        marginTop: 4,
    },
    startInitBtn: {
        backgroundColor: '#7FA6E8',
        height: 55,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
    },
    startInitBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1.5,
    },
    todayImageCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 18,
        elevation: 3,
        marginBottom: 10,
    },
    imageWrapper: {
        width: '100%',
        height: 220,
        borderRadius: 25,
        overflow: 'hidden',
        marginBottom: 15,
    },
    mainImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    imageTagBox: {
        position: 'absolute',
        top: 15,
        left: 15,
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        paddingHorizontal: 15,
        paddingVertical: 6,
        borderRadius: 10,
    },
    imageTagText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 0.5,
    },
    imageInfo: {
        paddingHorizontal: 5,
    },
    imageInfoTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    imageInfoDesc: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 6,
        lineHeight: 20,
    },
    viewCaseBtn: {
        backgroundColor: '#7FA6E8',
        height: 58,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
    },
    viewCaseBtnText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 1,
    },
    flashCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 24,
        elevation: 3,
        borderWidth: 2,
        borderColor: '#7FA6E8',
        marginBottom: 10,
        shadowColor: '#7FA6E8',
        shadowOpacity: 0.1,
    },
    flashHeaderRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    flashHeaderTitle: {
        fontSize: 14,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1.5,
    },
    flashIconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    flashContent: {
        fontSize: 16,
        color: '#1E293B',
        lineHeight: 26,
        fontWeight: '600',
    },
    flashFooterRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 30,
        paddingTop: 20,
        borderTopWidth: 1,
        borderTopColor: '#F0F7FF',
    },
    flashTagText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
    },
    readMoreBtn: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    readMoreText: {
        fontSize: 11,
        fontWeight: '900',
        color: '#7FA6E8',
        marginRight: 4,
    },
    liveStreamCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        elevation: 3,
        marginBottom: 10,
        borderWidth: 1,
        borderColor: '#FFF1F1',
    },
    liveTopRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    broadcastPill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F87171',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 15,
        opacity: 0.8,
    },
    redDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: '#FFFFFF',
        marginRight: 10,
    },
    broadcastPillText: {
        fontSize: 11,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: 1,
    },
    antennaIconCirle: {
        width: 54,
        height: 54,
        borderRadius: 16,
        backgroundColor: '#F8FAFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    liveStreamDetails: {
        marginBottom: 35,
    },
    liveStreamMainTitle: {
        fontSize: 26,
        fontWeight: '900',
        color: '#1E293B',
    },
    liveStreamSubtitle: {
        fontSize: 14,
        color: '#64748B',
        marginTop: 8,
        fontWeight: '600',
    },
    secureJoinBtn: {
        backgroundColor: '#86ACE3',
        height: 65,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        shadowColor: '#86ACE3',
        shadowOpacity: 0.3,
    },
    secureJoinBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1.5,
    },
    footerNav: {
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
        justifyContent: 'center',
    },
    footerItemLabel: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 5,
        opacity: 0.6,
    },
    footerItemLabelActive: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 5,
    },
    activeFooterCircle: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        width: 50,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default HomeScreen;
