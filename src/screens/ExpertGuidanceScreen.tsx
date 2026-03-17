import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { ChevronLeft, CalendarDays, Info, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const ExpertGuidanceScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.topHeader}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>EXPERT ADVICE</Text>
                <View style={{ width: 28 }} />
            </View>

            <View style={styles.header}>
                <Text style={styles.title}>Expert</Text>
                <Text style={styles.subTitle}>Guidance</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.promoCard}>
                    <View style={styles.promoIconWrap}>
                        <CalendarDays color="#7FA6E8" size={28} />
                    </View>
                    <View style={styles.promoTexts}>
                        <Text style={styles.promoTitle}>Book Expert Appointment</Text>
                        <Text style={styles.promoSub}>1-ON-1 PERSONALIZED SESSION</Text>
                    </View>
                    <Text style={styles.promoDesc}>
                        Schedule a private video or audio session with our top faculty to resolve your deepest doubts or craft your exam strategy.
                    </Text>
                    <TouchableOpacity
                        style={styles.findBtn}
                        onPress={() => navigation.navigate('ChooseExpert')}
                    >
                        <Text style={styles.findBtnText}>FIND AN EXPERT</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.howItWorksCard}>
                    <View style={styles.howHeader}>
                        <Info color="#FFFFFF" size={16} />
                        <Text style={styles.howTitle}>How it works</Text>
                    </View>
                    <View style={styles.stepRow}>
                        <View style={styles.stepNum}><Text style={styles.stepNumText}>1</Text></View>
                        <Text style={styles.stepText}>Select a subject expert from the listing.</Text>
                    </View>
                    <View style={styles.stepRow}>
                        <View style={styles.stepNum}><Text style={styles.stepNumText}>2</Text></View>
                        <Text style={styles.stepText}>Pick an available slot for a 15 or 30 min call.</Text>
                    </View>
                    <View style={styles.stepRow}>
                        <View style={styles.stepNum}><Text style={styles.stepNumText}>3</Text></View>
                        <Text style={styles.stepText}>Describe your doubt or goal to help faculty prepare.</Text>
                    </View>
                </View>

                <Text style={styles.sectionLabel}>RECENTLY RESOLVED</Text>
                <View style={styles.historyCard}>
                    <Text style={styles.historyLabel}>HISTORY</Text>
                    <Text style={styles.historyText}>
                        "No past appointments found. Your future session summaries will appear here."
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
    topHeader: {
        paddingHorizontal: 20,
        paddingTop: 15,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 12,
        fontWeight: '800',
        color: '#7FA6E8',
        letterSpacing: 2,
    },
    header: {
        paddingHorizontal: 24,
        marginTop: 5,
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
    },
    subTitle: {
        fontSize: 42,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -8,
    },
    content: {
        paddingHorizontal: 20,
    },
    promoCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        padding: 20,
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.03,
        shadowRadius: 15,
        marginBottom: 20,
    },
    promoIconWrap: {
        width: 60,
        height: 60,
        borderRadius: 20,
        backgroundColor: '#EFF6FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    promoTexts: {
        alignItems: 'center',
        marginBottom: 15,
    },
    promoTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#1E293B',
        textAlign: 'center',
    },
    promoSub: {
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1,
        marginTop: 4,
    },
    promoDesc: {
        fontSize: 13,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 18,
        marginBottom: 20,
        paddingHorizontal: 5,
    },
    findBtn: {
        backgroundColor: '#7FA6E8',
        width: '100%',
        height: 55,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    findBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1,
    },
    howItWorksCard: {
        backgroundColor: '#7FA6E8',
        borderRadius: 30,
        padding: 20,
        marginBottom: 30,
    },
    howHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    howTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#FFFFFF',
        marginLeft: 8,
    },
    stepRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    stepNum: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    stepNumText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '900',
    },
    stepText: {
        flex: 1,
        fontSize: 13,
        fontWeight: '600',
        color: '#FFFFFF',
        lineHeight: 18,
        opacity: 0.9,
    },
    sectionLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1.5,
        marginBottom: 15,
        marginLeft: 5,
    },
    historyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        padding: 20,
        alignItems: 'center',
    },
    historyLabel: {
        fontSize: 9,
        fontWeight: '900',
        color: '#CBD5E1',
        letterSpacing: 2,
        marginBottom: 10,
    },
    historyText: {
        fontSize: 13,
        color: '#94A3B8',
        textAlign: 'center',
        fontStyle: 'italic',
        lineHeight: 18,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        width: width,
        height: 80,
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
    },
    footerText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 4,
        opacity: 0.8,
    },
});

export default ExpertGuidanceScreen;
