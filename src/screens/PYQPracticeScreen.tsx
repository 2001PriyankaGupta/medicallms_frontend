import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, ChevronRight, History, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const PYQPracticeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [selectedCategory, setSelectedCategory] = useState('NEET PG');
    const [selectedYear, setSelectedYear] = useState('2023');

    const categories = ['NEET PG', 'INI-CET', 'FMGE'];
    const years = ['2023', '2022', '2021', '2020'];

    const getRecalls = () => {
        return [
            { id: 1, title: `${selectedCategory} ${selectedYear} Set 01`, subtitle: '30 HIGH-YIELD RECALLS • 45M ESTIMATED' },
            { id: 2, title: `${selectedCategory} ${selectedYear} Set 02`, subtitle: '30 HIGH-YIELD RECALLS • 45M ESTIMATED' },
            { id: 3, title: `${selectedCategory} ${selectedYear} Set 03`, subtitle: '30 HIGH-YIELD RECALLS • 45M ESTIMATED' },
        ];
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <ChevronLeft color="#1E293B" size={28} />
                    </TouchableOpacity>
                    <View style={styles.titleBox}>
                        <Text style={styles.practiceTitle}>Practice</Text>
                        <Text style={styles.hubTitle}>Hub</Text>
                    </View>
                </View>
                <View style={styles.aiLimitBadge}>
                    <Text style={styles.aiLimitText}>AI LIMIT <Text style={styles.aiLimitCount}>2/3</Text></Text>
                </View>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Exam Category */}
                <Text style={styles.sectionLabel}>EXAM CATEGORY</Text>
                <View style={styles.pillRow}>
                    {categories.map((cat) => (
                        <TouchableOpacity
                            key={cat}
                            style={[styles.pill, selectedCategory === cat && styles.activePill]}
                            onPress={() => setSelectedCategory(cat)}
                        >
                            <Text style={[styles.pillText, selectedCategory === cat && styles.activePillText]}>{cat}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Select Year */}
                <Text style={[styles.sectionLabel, { marginTop: 25 }]}>SELECT YEAR</Text>
                <View style={styles.pillRow}>
                    {years.map((yr) => (
                        <TouchableOpacity
                            key={yr}
                            style={[styles.pill, selectedYear === yr && styles.activePill]}
                            onPress={() => setSelectedYear(yr)}
                        >
                            <Text style={[styles.pillText, selectedYear === yr && styles.activePillText]}>{yr}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                {/* Available Recalls */}
                <View style={styles.recallHeaderRow}>
                    <Text style={styles.recallLabel}>AVAILABLE RECALLS</Text>
                    <Text style={styles.dbText}>(MOCK DATABASE)</Text>
                </View>

                <View style={styles.recallList}>
                    {getRecalls().map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.recallCard}
                            onPress={() => navigation.navigate('MockExam')}
                        >
                            <View style={styles.recallIconBox}>
                                <History color="#F59E0B" size={24} />
                            </View>
                            <View style={styles.recallContent}>
                                <Text style={styles.recallTitle}>{item.title}</Text>
                                <Text style={styles.recallSubtitle}>{item.subtitle}</Text>
                            </View>
                            <ChevronRight color="#E2E8F0" size={20} />
                        </TouchableOpacity>
                    ))}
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
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('PracticeHub')}>
                    <CheckSquare color="#FFFFFF" size={24} />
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 25,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backBtn: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginRight: 15,
    },
    titleBox: {
        justifyContent: 'center',
    },
    practiceTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
    },
    hubTitle: {
        fontSize: 22,
        fontWeight: '300',
        color: '#94A3B8',
        marginTop: -5,
    },
    aiLimitBadge: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 25,
        elevation: 2,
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
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
    sectionLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1.5,
        marginBottom: 15,
        opacity: 0.7,
    },
    pillRow: {
        flexDirection: 'row',
        gap: 10,
    },
    pill: {
        paddingHorizontal: 20,
        height: 50,
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 1,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    activePill: {
        backgroundColor: '#86ACE3',
        borderColor: '#86ACE3',
        elevation: 3,
    },
    pillText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#1E293B',
    },
    activePillText: {
        color: '#FFFFFF',
    },
    recallHeaderRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 35,
        marginBottom: 20,
        gap: 10,
    },
    recallLabel: {
        fontSize: 12,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
    },
    dbText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
    },
    recallList: {
        gap: 15,
    },
    recallCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
    },
    recallIconBox: {
        width: 55,
        height: 55,
        borderRadius: 18,
        backgroundColor: '#FFFBEB',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    recallContent: {
        flex: 1,
    },
    recallTitle: {
        fontSize: 16,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 4,
    },
    recallSubtitle: {
        fontSize: 9,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 0.5,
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
    footerTextActive: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 4,
    },
});

export default PYQPracticeScreen;
