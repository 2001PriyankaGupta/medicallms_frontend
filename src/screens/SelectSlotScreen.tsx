import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions } from 'react-native';
import { ChevronLeft, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const SelectSlotScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const todayNum = new Date().getDate();
    const currentYear = new Date().getFullYear();
    const [selectedDate, setSelectedDate] = useState(todayNum);
    const [selectedTime, setSelectedTime] = useState('09:00 AM');

    const dates = [
        { day: 'OCT', date: 24 },
        { day: 'OCT', date: 25 },
        { day: 'OCT', date: 26 },
        { day: 'OCT', date: 27 },
        { day: 'OCT', date: 28 },
    ];

    const times = [
        '09:00 AM', '09:30 AM', '10:00 AM', '11:15 AM', '02:00 PM', '04:30 PM'
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.topHeader}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>BOOKING</Text>
                <View style={{ width: 28 }} />
            </View>

            <View style={styles.header}>
                <Text style={styles.title}>Select</Text>
                <Text style={styles.subTitle}>a Slot</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <View style={styles.calendarCard}>
                    <View style={styles.calHeader}>
                        <Text style={styles.monthName}>October {currentYear}</Text>
                        <TouchableOpacity><Text style={styles.selectDateText}>SELECT DATE</Text></TouchableOpacity>
                    </View>
                    <View style={styles.datesRow}>
                        {dates.map((item) => {
                            const isPast = item.date < todayNum;
                            return (
                                <TouchableOpacity
                                    key={item.date}
                                    style={[
                                        styles.dateBox,
                                        selectedDate === item.date && styles.dateBoxActive,
                                        isPast && styles.dateBoxDisabled
                                    ]}
                                    onPress={() => !isPast && setSelectedDate(item.date)}
                                    disabled={isPast}
                                >
                                    <Text style={[
                                        styles.dateDay,
                                        selectedDate === item.date && styles.dateDayActive,
                                        isPast && styles.dateTextDisabled
                                    ]}>{item.day}</Text>
                                    <Text style={[
                                        styles.dateNum,
                                        selectedDate === item.date && styles.dateNumActive,
                                        isPast && styles.dateTextDisabled
                                    ]}>{item.date}</Text>
                                </TouchableOpacity>
                            );
                        })}
                    </View>
                </View>

                <Text style={styles.sectionLabel}>AVAILABLE TIMES</Text>
                <View style={styles.timesGrid}>
                    {times.map((time) => (
                        <TouchableOpacity
                            key={time}
                            style={[styles.timeBox, selectedTime === time && styles.timeBoxActive]}
                            onPress={() => setSelectedTime(time)}
                        >
                            <Text style={[styles.timeText, selectedTime === time && styles.timeTextActive]}>{time}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <TouchableOpacity
                    style={styles.nextBtn}
                    onPress={() => navigation.navigate('SessionDetails')}
                >
                    <Text style={styles.nextBtnText}>NEXT: SESSION DETAILS</Text>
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
    calendarCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        padding: 18,
        marginBottom: 25,
        elevation: 3,
    },
    calHeader: {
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
    selectDateText: {
        fontSize: 9,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1,
    },
    datesRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    dateBox: {
        width: (width - 110) / 5,
        height: 60,
        borderRadius: 15,
        backgroundColor: '#F8FAFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    dateBoxActive: {
        backgroundColor: '#7FA6E8',
        elevation: 3,
    },
    dateBoxDisabled: {
        backgroundColor: '#F1F5F9',
        opacity: 0.5,
    },
    dateDay: {
        fontSize: 8,
        fontWeight: '800',
        color: '#94A3B8',
        marginBottom: 2,
    },
    dateDayActive: {
        color: '#FFFFFF',
        opacity: 0.8,
    },
    dateNum: {
        fontSize: 16,
        fontWeight: '800',
        color: '#1E293B',
    },
    dateNumActive: {
        color: '#FFFFFF',
    },
    dateTextDisabled: {
        color: '#CBD5E1',
    },
    sectionLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1.5,
        marginBottom: 15,
        marginLeft: 5,
    },
    timesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    timeBox: {
        width: '48%',
        height: 55,
        borderRadius: 15,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    timeBoxActive: {
        backgroundColor: '#EFF6FF',
        borderColor: '#7FA6E8',
    },
    timeText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
    },
    timeTextActive: {
        color: '#7FA6E8',
    },
    nextBtn: {
        backgroundColor: '#7FA6E8',
        height: 60,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    nextBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1,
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

export default SelectSlotScreen;
