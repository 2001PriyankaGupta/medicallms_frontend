import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, Flame, Award, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, Play, Stethoscope, FileText, CheckCircle2 } from 'lucide-react-native';
import Svg, { Circle, G } from 'react-native-svg';

const { width } = Dimensions.get('window');

const StudyTrackerScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const consistency = 84;
    const radius = 85;
    const strokeWidth = 18;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (circumference * consistency) / 100;

    const historyItems = [
        { id: 1, title: 'Cranial Nerves', duration: '120 MINS', date: 'OCT 25', icon: <Play color="#86ACE3" size={20} fill="#86ACE3" opacity={0.1} />, type: 'play' },
        { id: 2, title: 'Pharmacology', duration: '45 MINS', date: 'OCT 24', icon: <Stethoscope color="#86ACE3" size={20} />, type: 'med' },
        { id: 3, title: 'Mock Exam 01', duration: '180 MINS', date: 'OCT 23', icon: <FileText color="#86ACE3" size={20} />, type: 'doc' },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.header}>
                <Text style={styles.studyText}>Study</Text>
                <Text style={styles.trackerText}>TRACKER</Text>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Main Progress Card */}
                <View style={styles.mainCard}>
                    <View style={styles.donutContainer}>
                        <Svg width={220} height={220} viewBox="0 0 200 200">
                            <G rotation="-90" origin="100, 100">
                                <Circle
                                    cx="100"
                                    cy="100"
                                    r={radius}
                                    stroke="#F1F5F9"
                                    strokeWidth={strokeWidth}
                                    fill="transparent"
                                />
                                <Circle
                                    cx="100"
                                    cy="100"
                                    r={radius}
                                    stroke="#00AEEF"
                                    strokeWidth={strokeWidth}
                                    strokeDasharray={circumference}
                                    strokeDashoffset={strokeDashoffset}
                                    strokeLinecap="round"
                                    fill="transparent"
                                />
                            </G>
                        </Svg>
                        <View style={styles.donutTextContainer}>
                            <Text style={styles.consistencyPercent}>{consistency}%</Text>
                            <Text style={styles.consistencyLabel}>CONSISTENCY</Text>
                        </View>
                    </View>

                    <View style={styles.innerCardsRow}>
                        <View style={styles.innerCard}>
                            <View style={styles.innerCardIcon}>
                                <Flame color="#FF7E21" size={24} fill="#FF7E21" />
                            </View>
                            <View>
                                <Text style={styles.innerCardValue}>12</Text>
                                <Text style={styles.innerCardLabel}>ACTIVE STREAK</Text>
                            </View>
                        </View>
                        <View style={styles.innerCard}>
                            <View style={styles.innerCardIcon}>
                                <Award color="#FFD700" size={24} fill="#FFD700" />
                            </View>
                            <View>
                                <Text style={styles.innerCardValue}>Elite</Text>
                                <Text style={styles.innerCardLabel}>TIER RANK</Text>
                            </View>
                        </View>
                    </View>
                </View>

                {/* Quick Stats Row */}
                <View style={styles.quickStatsRow}>
                    <View style={styles.quickStatBox}>
                        <Text style={styles.quickStatLabel}>WEEKLY AVG</Text>
                        <Text style={styles.quickStatValue}>4.2h</Text>
                    </View>
                    <View style={styles.quickStatBox}>
                        <Text style={styles.quickStatLabel}>TOTAL SYNC</Text>
                        <Text style={styles.quickStatValue}>156h</Text>
                    </View>
                    <View style={styles.quickStatBox}>
                        <Text style={styles.quickStatLabel}>IDLE DAYS</Text>
                        <Text style={styles.quickStatValue}>2</Text>
                    </View>
                </View>

                {/* Archive History Section */}
                <Text style={styles.sectionHeader}>ARCHIVE HISTORY</Text>
                <View style={styles.historyList}>
                    {historyItems.map((item) => (
                        <View key={item.id} style={styles.historyCard}>
                            <View style={styles.historyIconBg}>
                                {item.icon}
                            </View>
                            <View style={styles.historyContent}>
                                <Text style={styles.historyTitle}>{item.title}</Text>
                                <Text style={styles.historyDetails}>{item.duration}    |    {item.date}</Text>
                            </View>
                            <View style={styles.checkCircle}>
                                <CheckCircle2 color="#7FA6E8" size={24} fill="#FFFFFF" />
                            </View>
                        </View>
                    ))}
                </View>

                {/* Action Button */}
                <TouchableOpacity style={styles.initiateBtn}>
                    <Text style={styles.initiateBtnText}>INITIATE NEURAL SESSION</Text>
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
                    <CheckSquare color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>PRACTICE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('AICore')}>
                    <Bot color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>AI CORE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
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
        paddingHorizontal: 25,
        paddingTop: 20,
        paddingBottom: 20,
    },
    studyText: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
    },
    trackerText: {
        fontSize: 42,
        fontWeight: '900',
        color: '#7FA6E8',
        marginTop: -10,
        letterSpacing: 2,
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
    mainCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 15 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
        marginBottom: 25,
    },
    donutContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    donutTextContainer: {
        position: 'absolute',
        alignItems: 'center',
    },
    consistencyPercent: {
        fontSize: 52,
        fontWeight: '900',
        color: '#1E293B',
    },
    consistencyLabel: {
        fontSize: 9,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1.5,
        marginTop: -5,
    },
    innerCardsRow: {
        flexDirection: 'row',
        gap: 15,
        width: '100%',
    },
    innerCard: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFF',
        padding: 15,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    innerCardIcon: {
        marginRight: 12,
    },
    innerCardValue: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
    },
    innerCardLabel: {
        fontSize: 8,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    quickStatsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
        gap: 10,
    },
    quickStatBox: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 15,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    quickStatLabel: {
        fontSize: 8,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.8,
        marginBottom: 8,
    },
    quickStatValue: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    sectionHeader: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1.5,
        marginBottom: 15,
        opacity: 0.7,
    },
    historyList: {
        gap: 15,
        marginBottom: 30,
    },
    historyCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        padding: 18,
        borderRadius: 25,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    historyIconBg: {
        width: 48,
        height: 48,
        borderRadius: 14,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    historyContent: {
        flex: 1,
    },
    historyTitle: {
        fontSize: 15,
        fontWeight: '900',
        color: '#1E293B',
    },
    historyDetails: {
        fontSize: 9,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.5,
        marginTop: 4,
    },
    checkCircle: {
        marginLeft: 10,
    },
    initiateBtn: {
        backgroundColor: '#86ACE3',
        height: 65,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 8,
        shadowColor: '#86ACE3',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        marginTop: 10,
    },
    initiateBtnText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 1.5,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: width,
        height: 90,
        backgroundColor: '#7FA6E8',
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingBottom: 20,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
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

export default StudyTrackerScreen;
