import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { BookOpen, History, Image as ImageIcon, Shuffle, Sparkles, FileText, Settings, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, ChevronLeft } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const PracticeHubScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const practiceCards = [
        { title: 'Subject-Wise', subtitle: 'FOCUSED MASTERY', icon: <BookOpen color="#7FA6E8" size={24} />, color: '#F0F7FF' },
        { title: 'PYQ Practice', subtitle: 'PREVIOUS YEARS', icon: <History color="#7FA6E8" size={24} />, color: '#FDF7F0' },
        { title: 'Image-Based', subtitle: 'VISUAL DIAGNOSIS', icon: <ImageIcon color="#7FA6E8" size={24} />, color: '#F5F5FF' },
        { title: 'Random Practice', subtitle: 'MIXED MCQS', icon: <Shuffle color="#7FA6E8" size={24} />, color: '#F0FFFA' },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#7FA6E8" />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <ChevronLeft color="#1E293B" size={24} />
                    </TouchableOpacity>
                    <View style={styles.aiLimitBadge}>
                        <Text style={styles.aiLimitText}>AI LIMIT <Text style={styles.aiLimitCount}>2/3</Text></Text>
                    </View>
                </View>
                <Text style={styles.practiceTitle}>Practice</Text>
                <Text style={styles.hubTitle}>Hub</Text>
            </View>

            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* 2x2 Grid */}
                <View style={styles.gridContainer}>
                    {practiceCards.map((card, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.card}
                            onPress={() => {
                                if (card.title === 'Subject-Wise') {
                                    navigation.navigate('SubjectSelection');
                                } else if (card.title === 'PYQ Practice') {
                                    navigation.navigate('PYQPractice');
                                } else if (card.title === 'Image-Based') {
                                    navigation.navigate('ImageBasedPractice');
                                } else if (card.title === 'Random Practice') {
                                    navigation.navigate('RandomPractice');
                                }
                            }}
                        >
                            <View style={[styles.iconBox, { backgroundColor: card.color }]}>
                                {card.icon}
                            </View>
                            <Text style={styles.cardTitle}>{card.title}</Text>
                            <Text style={styles.cardSubtitle}>{card.subtitle}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* AI Core Generator Card */}
                <View style={styles.aiGeneratorCard}>
                    <View style={styles.aiHeader}>
                        <View style={styles.aiIconBox}>
                            <Sparkles color="#7FA6E8" size={24} />
                        </View>
                        <View>
                            <Text style={styles.aiTitle}>AI Core Generator</Text>
                            <Text style={styles.aiSubtitle}>RANDOM HIGH-YIELD</Text>
                        </View>
                    </View>
                    <View style={styles.aiContentBox}>
                        <Text style={styles.aiDescription}>Generate a mixed clinical set across all 19 subjects.</Text>
                        <TouchableOpacity
                            style={styles.initializeBtn}
                            onPress={() => navigation.navigate('AICoreSync')}
                        >
                            <Text style={styles.initializeBtnText}>INITIALIZE AI SYNC</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Global Testing Section */}
                <Text style={styles.sectionHeader}>GLOBAL TESTING</Text>
                <View style={styles.testingRow}>
                    <TouchableOpacity
                        style={styles.testingCard}
                        onPress={() => navigation.navigate('MockExam')}
                    >
                        <FileText color="#7FA6E8" size={20} />
                        <Text style={styles.testingCardText}>Mock Exams</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.testingCard}
                        onPress={() => navigation.navigate('CustomTests')}
                    >
                        <Settings color="#7FA6E8" size={20} />
                        <Text style={styles.testingCardText}>Custom Tests</Text>
                    </TouchableOpacity>
                </View>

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
                <TouchableOpacity style={styles.footerItem}>
                    <View style={styles.activeFooterCircle}>
                        <CheckSquare color="#7FA6E8" size={24} />
                    </View>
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
        paddingHorizontal: 24,
        paddingTop: 10,
        paddingBottom: 20,
    },
    headerTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 15,
    },
    backBtn: {
        padding: 5,
        marginLeft: -5,
    },
    aiLimitBadge: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    aiLimitText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    aiLimitCount: {
        color: '#7FA6E8',
    },
    practiceTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#1E293B',
    },
    hubTitle: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
        marginTop: -5,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 24,
    },
    gridContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 25,
    },
    card: {
        width: (width - 64) / 2,
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        padding: 20,
        marginBottom: 16,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
    },
    iconBox: {
        width: 45,
        height: 45,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 4,
    },
    cardSubtitle: {
        fontSize: 9,
        fontWeight: '700',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    aiGeneratorCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 25,
        marginBottom: 30,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.08,
        shadowRadius: 20,
    },
    aiHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    aiIconBox: {
        width: 50,
        height: 50,
        borderRadius: 15,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    aiTitle: {
        fontSize: 17,
        fontWeight: '900',
        color: '#1E293B',
    },
    aiSubtitle: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    aiContentBox: {
        backgroundColor: '#F0F7FF',
        borderRadius: 20,
        padding: 20,
        alignItems: 'center',
    },
    aiDescription: {
        fontSize: 13,
        color: '#64748B',
        textAlign: 'center',
        marginBottom: 15,
        fontWeight: '500',
    },
    initializeBtn: {
        backgroundColor: '#86ACE3',
        width: '100%',
        height: 55,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    initializeBtnText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1,
    },
    sectionHeader: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1.5,
        marginBottom: 15,
    },
    testingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    testingCard: {
        flex: 0.48,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
    },
    testingCardText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#1E293B',
        marginLeft: 12,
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

export default PracticeHubScreen;
