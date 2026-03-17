import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { ChevronLeft, ChevronRight, Video, RotateCcw, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const ScheduleScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [activeTab, setActiveTab] = useState('MONTH');
    const [selectedDate, setSelectedDate] = useState(new Date().getDate());

    const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    const today = new Date();
    const currentMonth = today.toLocaleString('default', { month: 'long' });
    const currentYear = today.getFullYear();

    // Simple logic for 31 days
    const dates = Array.from({ length: 31 }, (_, i) => i + 1);

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.topHeader}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>CALENDAR</Text>
                <View style={{ width: 28 }} />
            </View>

            <View style={styles.titleSection}>
                <Text style={styles.myText}>My</Text>
                <Text style={styles.scheduleText}>Schedule</Text>
            </View>

            <View style={styles.toggleContainer}>
                <TouchableOpacity
                    style={[styles.toggleBtn, activeTab === 'MONTH' && styles.toggleBtnActive]}
                    onPress={() => setActiveTab('MONTH')}
                >
                    <Text style={[styles.toggleText, activeTab === 'MONTH' && styles.toggleTextActive]}>MONTH</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.toggleBtn, activeTab === 'WEEK' && styles.toggleBtnActive]}
                    onPress={() => setActiveTab('WEEK')}
                >
                    <Text style={[styles.toggleText, activeTab === 'WEEK' && styles.toggleTextActive]}>WEEK</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.calendarCard}>
                    <View style={styles.calendarHeader}>
                        <Text style={styles.monthName}>{currentMonth} {currentYear}</Text>
                        <View style={styles.calNav}>
                            <TouchableOpacity><ChevronLeft color="#1E293B" size={20} /></TouchableOpacity>
                            <TouchableOpacity><ChevronRight color="#1E293B" size={20} /></TouchableOpacity>
                        </View>
                    </View>

                    <View style={styles.daysRow}>
                        {days.map((day, idx) => (
                            <Text key={idx} style={styles.dayText}>{day}</Text>
                        ))}
                    </View>

                    <View style={styles.datesGrid}>
                        {dates.map((date) => (
                            <TouchableOpacity
                                key={date}
                                style={[styles.dateBox, selectedDate === date && styles.dateBoxActive]}
                                onPress={() => setSelectedDate(date)}
                            >
                                <Text style={[styles.dateText, selectedDate === date && styles.dateTextActive]}>{date}</Text>
                                {(date === 27 || date === 15) && <View style={styles.dotIndicator} />}
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>

                <Text style={styles.sectionLabel}>AGENDA • {selectedDate} {currentMonth.substring(0, 3).toUpperCase()}</Text>

                <View style={styles.agendaItem}>
                    <View style={[styles.agendaIcon, { backgroundColor: '#EFF6FF' }]}>
                        <Video color="#7FA6E8" size={20} />
                    </View>
                    <View style={styles.agendaInfo}>
                        <Text style={styles.agendaTime}>14:00 • CLASS</Text>
                        <Text style={styles.agendaTitle}>ECG Masterclass</Text>
                    </View>
                    <ChevronRight color="#E2E8F0" size={20} />
                </View>

                <View style={styles.agendaItem}>
                    <View style={[styles.agendaIcon, { backgroundColor: '#F0FDF4' }]}>
                        <RotateCcw color="#10B981" size={20} />
                    </View>
                    <View style={styles.agendaInfo}>
                        <Text style={styles.agendaTime}>18:00 • REVISION</Text>
                        <Text style={styles.agendaTitle}>Neuro Anatomy Rev</Text>
                    </View>
                    <ChevronRight color="#E2E8F0" size={20} />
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
    titleSection: {
        paddingHorizontal: 24,
        marginTop: 5,
        marginBottom: 15,
    },
    myText: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
    },
    scheduleText: {
        fontSize: 42,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -8,
    },
    toggleContainer: {
        marginHorizontal: 24,
        height: 50,
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        flexDirection: 'row',
        padding: 5,
        marginBottom: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    toggleBtn: {
        flex: 1,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    toggleBtnActive: {
        backgroundColor: '#7FA6E8',
    },
    toggleText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#1E293B',
    },
    toggleTextActive: {
        color: '#FFFFFF',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
    },
    calendarCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        padding: 15,
        marginBottom: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.03,
        shadowRadius: 15,
    },
    calendarHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    monthName: {
        fontSize: 18,
        fontWeight: '800',
        color: '#1E293B',
    },
    calNav: {
        flexDirection: 'row',
    },
    daysRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 15,
    },
    dayText: {
        fontSize: 11,
        fontWeight: '800',
        color: '#94A3B8',
        width: (width - 100) / 7,
        textAlign: 'center',
    },
    datesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    dateBox: {
        width: (width - 100) / 7,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
    },
    dateBoxActive: {
        backgroundColor: '#7FA6E8',
        borderRadius: 12,
        elevation: 2,
    },
    dateText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
    },
    dateTextActive: {
        color: '#FFFFFF',
    },
    dotIndicator: {
        width: 3,
        height: 3,
        borderRadius: 1.5,
        backgroundColor: '#7FA6E8',
        position: 'absolute',
        bottom: 5,
    },
    sectionLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1.5,
        marginBottom: 15,
        marginLeft: 5,
    },
    agendaItem: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 10,
        elevation: 1,
    },
    agendaIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 15,
    },
    agendaInfo: {
        flex: 1,
    },
    agendaTime: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        marginBottom: 2,
    },
    agendaTitle: {
        fontSize: 16,
        fontWeight: '800',
        color: '#1E293B',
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

export default ScheduleScreen;
