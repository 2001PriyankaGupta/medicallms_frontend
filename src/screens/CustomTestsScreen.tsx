import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, ChevronRight, Stethoscope, FileClock, Info, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const CustomTestsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.titleSection}>
                    <Text style={styles.customText}>Custom</Text>
                    <Text style={styles.testsText}>Tests</Text>
                </View>

                {/* Cards */}
                <TouchableOpacity
                    style={styles.mainCard}
                    onPress={() => navigation.navigate('CustomPracticeTest')}
                >
                    <View style={styles.iconBox}>
                        <Stethoscope color="#7FA6E8" size={32} />
                    </View>
                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>Custom Practice Test</Text>
                        <Text style={styles.cardSub}>FLEXIBLE LEARNING & CONCEPT REINFORCEMENT</Text>
                    </View>
                    <ChevronRight color="#E2E8F0" size={24} />
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.mainCard}
                    onPress={() => navigation.navigate('CustomMockTest')}
                >
                    <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                        <FileClock color="#7FA6E8" size={28} />
                    </View>
                    <View style={styles.cardContent}>
                        <Text style={styles.cardTitle}>Custom Mock Test</Text>
                        <Text style={styles.cardSub}>SIMULATE REAL EXAM ENVIRONMENT</Text>
                    </View>
                    <ChevronRight color="#E2E8F0" size={24} />
                </TouchableOpacity>

                {/* Analytics Section */}
                <View style={styles.analyticsBox}>
                    <View style={styles.analyticsHeader}>
                        <Info color="#7FA6E8" size={18} fill="#7FA6E8" opacity={0.2} />
                        <Text style={styles.analyticsTitle}>ANALYTICS TRACKING</Text>
                    </View>
                    <Text style={styles.analyticsDesc}>
                        Both modes track accuracy, time per question, and topic performance to optimize your AI study path.
                    </Text>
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
        height: 60,
        justifyContent: 'center',
        paddingHorizontal: 15,
    },
    backBtn: {
        padding: 5,
    },
    container: {
        flex: 1,
        paddingHorizontal: 25,
    },
    titleSection: {
        marginTop: 20,
        marginBottom: 35,
    },
    customText: {
        fontSize: 36,
        fontWeight: '300',
        color: '#1E293B',
    },
    testsText: {
        fontSize: 48,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -10,
    },
    mainCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 25,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
    },
    iconBox: {
        width: 65,
        height: 65,
        borderRadius: 20,
        backgroundColor: '#F3F8FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 20,
    },
    cardContent: {
        flex: 1,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 6,
    },
    cardSub: {
        fontSize: 10,
        fontWeight: '800',
        color: '#64748B',
        letterSpacing: 0.5,
        lineHeight: 14,
    },
    analyticsBox: {
        backgroundColor: '#F0F7FF',
        borderRadius: 40,
        padding: 30,
        marginTop: 15,
        borderWidth: 1,
        borderColor: '#E0EEFF',
    },
    analyticsHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        gap: 10,
    },
    analyticsTitle: {
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1,
    },
    analyticsDesc: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 20,
        fontWeight: '500',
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

export default CustomTestsScreen;
