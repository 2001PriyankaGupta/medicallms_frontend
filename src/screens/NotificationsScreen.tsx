import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { Settings, Video, Brain, FileText, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, BellRing, Info } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const NotificationsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [activeTab, setActiveTab] = useState('ALL');
    const tabs = ['ALL', 'CLASS', 'TEST', 'STUDY', 'ANNOUNCE'];

    const allNotifications = [
        {
            id: 1,
            type: 'CLASS',
            title: 'Live Class Starting Soon',
            desc: 'Dr. Anand is starting "ECG Interpretation" in 10 minutes. Tap to join!',
            time: '04:43 PM',
            icon: <Video color="#F87171" size={20} />,
            iconBg: '#FEF2F2'
        },
        {
            id: 2,
            type: 'STUDY',
            title: 'Daily Goal Reminder',
            desc: 'You still have 45 mins of Pharmacology left for today. Keep the streak alive!',
            time: '02:53 PM',
            icon: <Brain color="#7FA6E8" size={20} />,
            iconBg: '#F8FAFF'
        },
        {
            id: 3,
            type: 'TEST',
            title: 'Mock Results Published',
            desc: 'NEET PG Full Mock #4 results are out. You ranked #452 nationally!',
            time: '04:53 PM',
            icon: <FileText color="#34D399" size={20} />,
            iconBg: '#F0FDF4'
        },
        {
            id: 4,
            type: 'ANNOUNCE',
            title: 'New Scholarship Program',
            desc: 'Register now for the National Medpoint Scholarship 2023.',
            time: '11:20 AM',
            icon: <BellRing color="#F59E0B" size={20} />,
            iconBg: '#FFFBEB'
        }
    ];

    const filteredNotifications = activeTab === 'ALL'
        ? allNotifications
        : allNotifications.filter(n => n.type === activeTab);

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Alerts &</Text>
                    <Text style={styles.subTitle}>Updates</Text>
                </View>
                <TouchableOpacity
                    style={styles.settingsBtn}
                    onPress={() => navigation.navigate('NotificationSettings')}
                >
                    <Settings color="#1E293B" size={22} />
                </TouchableOpacity>
            </View>

            <View style={styles.tabContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabScroll}>
                    {tabs.map((tab) => (
                        <TouchableOpacity
                            key={tab}
                            style={[styles.tab, activeTab === tab && styles.activeTab]}
                            onPress={() => setActiveTab(tab)}
                        >
                            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>{tab}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {filteredNotifications.length > 0 ? (
                    filteredNotifications.map((item) => (
                        <TouchableOpacity key={item.id} style={styles.notificationCard}>
                            <View style={[styles.iconContainer, { backgroundColor: item.iconBg }]}>
                                {item.icon}
                            </View>
                            <View style={styles.cardInfo}>
                                <View style={styles.cardHeader}>
                                    <Text style={styles.cardCategory}>{item.type}</Text>
                                    <Text style={styles.cardTime}>{item.time} 🔵</Text>
                                </View>
                                <Text style={styles.cardTitle}>{item.title}</Text>
                                <Text style={styles.cardDesc}>{item.desc}</Text>
                            </View>
                        </TouchableOpacity>
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <Info color="#94A3B8" size={48} />
                        <Text style={styles.emptyText}>No {activeTab.toLowerCase()} updates yet.</Text>
                    </View>
                )}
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
    header: {
        paddingHorizontal: 24,
        paddingTop: 30,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
    },
    subTitle: {
        fontSize: 38,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -8,
    },
    settingsBtn: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    tabContainer: {
        marginBottom: 15,
    },
    tabScroll: {
        paddingHorizontal: 24,
    },
    tab: {
        paddingHorizontal: 20,
        height: 42,
        borderRadius: 21,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    activeTab: {
        backgroundColor: '#7FA6E8',
        borderColor: '#7FA6E8',
    },
    tabText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#64748B',
        letterSpacing: 1,
    },
    activeTabText: {
        color: '#FFFFFF',
    },
    content: {
        flex: 1,
        paddingHorizontal: 24,
    },
    notificationCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        padding: 15,
        flexDirection: 'row',
        marginBottom: 12,
        elevation: 2,
    },
    iconContainer: {
        width: 50,
        height: 50,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
    },
    cardInfo: {
        flex: 1,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 2,
    },
    cardCategory: {
        fontSize: 10,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: 1,
    },
    cardTime: {
        fontSize: 9,
        color: '#94A3B8',
        fontWeight: '700',
    },
    cardTitle: {
        fontSize: 15,
        fontWeight: '800',
        color: '#1E293B',
        marginBottom: 2,
    },
    cardDesc: {
        fontSize: 12,
        color: '#64748B',
        lineHeight: 16,
    },
    emptyState: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        marginTop: 20,
        fontSize: 14,
        color: '#94A3B8',
        fontWeight: '600',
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
    },
    footerText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 5,
        opacity: 0.8,
    },
});

export default NotificationsScreen;
