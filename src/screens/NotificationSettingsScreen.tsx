import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Switch, Dimensions } from 'react-native';
import { ChevronLeft, Bell, MessageCircle, Tv, Zap, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const NotificationSettingsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [settings, setSettings] = useState({
        push: true,
        masterclass: true,
        aiPlan: false,
        reminders: true
    });

    const toggleSwitch = (key: keyof typeof settings) => {
        setSettings(prev => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>NOTIFICATION SETTINGS</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.titleSection}>
                    <Text style={styles.myText}>Alert</Text>
                    <Text style={styles.profileText}>Center</Text>
                </View>

                {/* Settings Card */}
                <View style={styles.settingsCard}>
                    <View style={styles.settingItem}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F9FF' }]}>
                            <Bell color="#7FA6E8" size={20} />
                        </View>
                        <View style={styles.settingText}>
                            <Text style={styles.settingLabel}>General Push</Text>
                            <Text style={styles.settingSub}>Major news and updates</Text>
                        </View>
                        <Switch
                            trackColor={{ false: '#E2E8F0', true: '#7FA6E8' }}
                            thumbColor={settings.push ? '#FFFFFF' : '#FFFFFF'}
                            onValueChange={() => toggleSwitch('push')}
                            value={settings.push}
                        />
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.settingItem}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0FDF4' }]}>
                            <Tv color="#10B981" size={20} />
                        </View>
                        <View style={styles.settingText}>
                            <Text style={styles.settingLabel}>Masterclass Alerts</Text>
                            <Text style={styles.settingSub}>When a live session starts</Text>
                        </View>
                        <Switch
                            trackColor={{ false: '#E2E8F0', true: '#7FA6E8' }}
                            thumbColor={settings.masterclass ? '#FFFFFF' : '#FFFFFF'}
                            onValueChange={() => toggleSwitch('masterclass')}
                            value={settings.masterclass}
                        />
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.settingItem}>
                        <View style={[styles.iconBox, { backgroundColor: '#F5F3FF' }]}>
                            <Zap color="#8B5CF6" size={20} />
                        </View>
                        <View style={styles.settingText}>
                            <Text style={styles.settingLabel}>AI Study Plan</Text>
                            <Text style={styles.settingSub}>Daily plan is optimized</Text>
                        </View>
                        <Switch
                            trackColor={{ false: '#E2E8F0', true: '#7FA6E8' }}
                            thumbColor={settings.aiPlan ? '#FFFFFF' : '#FFFFFF'}
                            onValueChange={() => toggleSwitch('aiPlan')}
                            value={settings.aiPlan}
                        />
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.settingItem}>
                        <View style={[styles.iconBox, { backgroundColor: '#FFF7ED' }]}>
                            <MessageCircle color="#F59E0B" size={20} />
                        </View>
                        <View style={styles.settingText}>
                            <Text style={styles.settingLabel}>Direct Messages</Text>
                            <Text style={styles.settingSub}>Mentors and peers</Text>
                        </View>
                        <Switch
                            trackColor={{ false: '#E2E8F0', true: '#7FA6E8' }}
                            thumbColor={settings.reminders ? '#FFFFFF' : '#FFFFFF'}
                            onValueChange={() => toggleSwitch('reminders')}
                            value={settings.reminders}
                        />
                    </View>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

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
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    backBtn: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 2,
    },
    scrollContent: {
        paddingHorizontal: 25,
    },
    titleSection: {
        marginTop: 20,
        marginBottom: 35,
    },
    myText: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
    },
    profileText: {
        fontSize: 42,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -8,
    },
    settingsCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 10,
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    settingText: {
        flex: 1,
    },
    settingLabel: {
        fontSize: 16,
        fontWeight: '800',
        color: '#1E293B',
    },
    settingSub: {
        fontSize: 11,
        fontWeight: '600',
        color: '#94A3B8',
        marginTop: 2,
    },
    divider: {
        height: 1,
        backgroundColor: '#F8FAFF',
        marginVertical: 15,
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
});

export default NotificationSettingsScreen;
