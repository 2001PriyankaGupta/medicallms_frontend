import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, Antenna, Home as HomeIcon, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const LiveSchedulesScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const liveSessions = [
        {
            title: 'Neuroanatomy Masterclass',
            doctor: 'Dr. Anand Sharma',
            connected: '1.2k connected',
            tags: ['HIGH YIELD', 'ANATOMY']
        },
        {
            title: 'ECG in 60 Minutes',
            doctor: 'Dr. Sarah Johnson',
            connected: '850 connected',
            tags: ['MEDICINE', 'CLINICAL']
        },
        {
            title: 'Renal Physiology Core',
            doctor: 'Dr. Vikram Mehra',
            connected: '540 connected',
            tags: ['PHYSIOLOGY']
        }
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#7FA6E8" />

            {/* Header Curve Background */}
            <View style={styles.headerBackground}>
                <View style={styles.headerTop}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <ChevronLeft color="#FFFFFF" size={28} />
                    </TouchableOpacity>
                </View>
                <Text style={styles.liveTitle}>Live</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {liveSessions.map((session, index) => (
                    <View key={index} style={styles.sessionCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.liveBadge}>
                                <Text style={styles.liveBadgeText}>LIVE NOW</Text>
                            </View>
                            <View style={styles.tagsContainer}>
                                {session.tags.map((tag, tIndex) => (
                                    <View key={tIndex} style={styles.tagPill}>
                                        <Text style={styles.tagPillText}>{tag}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        <Text style={styles.sessionTitle}>{session.title}</Text>
                        <Text style={styles.doctorInfo}>{session.doctor} • {session.connected}</Text>

                        <TouchableOpacity
                            style={styles.joinBtn}
                            onPress={() => navigation.navigate('LiveSessionView')}
                        >
                            <Text style={styles.joinBtnText}>JOIN SESSION</Text>
                        </TouchableOpacity>
                    </View>
                ))}

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Home')}>
                    <HomeIcon color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>HOME</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
                    <View style={styles.activeFooterCircle}>
                        <Antenna color="#7FA6E8" size={24} />
                    </View>
                    <Text style={styles.footerTextActive}>LIVE</Text>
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
    headerBackground: {
        backgroundColor: '#86ACE3',
        height: 220,
        borderBottomLeftRadius: 60,
        borderBottomRightRadius: 60,
        paddingHorizontal: 25,
        justifyContent: 'center',
    },
    headerTop: {
        position: 'absolute',
        top: 50,
        left: 20,
    },
    backBtn: {
        padding: 5,
    },
    liveTitle: {
        color: '#FFFFFF',
        fontSize: 60,
        fontWeight: '300',
        marginTop: 20,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingTop: 30,
    },
    sessionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 25,
        marginBottom: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    liveBadge: {
        backgroundColor: '#EF4444',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
    },
    liveBadgeText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '900',
    },
    tagsContainer: {
        flexDirection: 'row',
        gap: 8,
    },
    tagPill: {
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    tagPillText: {
        fontSize: 8,
        fontWeight: '900',
        color: '#94A3B8',
    },
    sessionTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 8,
    },
    doctorInfo: {
        fontSize: 13,
        color: '#64748B',
        fontWeight: '600',
        marginBottom: 25,
    },
    joinBtn: {
        backgroundColor: '#86ACE3',
        height: 55,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    joinBtnText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1,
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

export default LiveSchedulesScreen;
