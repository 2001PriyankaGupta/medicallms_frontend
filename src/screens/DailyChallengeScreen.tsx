import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar, Dimensions, ScrollView } from 'react-native';
import { ChevronLeft, Circle, CheckCircle2, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const DailyChallengeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [timeLeft, setTimeLeft] = useState(60);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);

    useEffect(() => {
        if (timeLeft === 0) return;
        const timer = setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft]);

    const options = [
        "Rupture of a berry aneurysm",
        "Arteriovenous malformation bleed",
        "Hypertensive intracerebral hemorrhage",
        "Amyloid angiopathy"
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" backgroundColor="#7FA6E8" />

            {/* Sticky Header Section */}
            <View style={styles.blueHeader}>
                <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#FFFFFF" size={28} />
                </TouchableOpacity>
                <View style={styles.headerTitleBox}>
                    <Text style={styles.headerTitle}>DAILY CHALLENGE</Text>
                </View>
                <View style={{ width: 44 }} />
            </View>

            {/* Scrollable Content */}
            <ScrollView
                style={styles.scrollView}
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Timer Section */}
                <View style={styles.timerSection}>
                    <View style={styles.timerCircle}>
                        <Text style={styles.timerText}>{timeLeft}s</Text>
                    </View>
                    <Text style={styles.timerLabel}>TIME REMAINING</Text>
                </View>

                {/* Question Card */}
                <View style={styles.questionCard}>
                    <View style={styles.caseHeader}>
                        <Text style={styles.caseSymbol}>“</Text>
                        <Text style={styles.caseLabel}>CLINICAL CASE</Text>
                    </View>

                    <Text style={styles.questionText}>
                        A 45-year-old male presents with sudden onset of 'the worst headache of his life'. Non-contrast CT brain shows hyperdensity in the basal cisterns. What is the most likely underlying cause?
                    </Text>

                    <View style={styles.optionsContainer}>
                        {options.map((option, index) => (
                            <TouchableOpacity
                                key={index}
                                style={[styles.optionItem, selectedOption === index && styles.optionItemSelected]}
                                onPress={() => setSelectedOption(index)}
                            >
                                <Text style={[styles.optionText, selectedOption === index && styles.optionTextSelected]}>{option}</Text>
                                {selectedOption === index ? (
                                    <CheckCircle2 color="#7FA6E8" size={24} fill="#7FA6E8" strokeWidth={0} />
                                ) : (
                                    <Circle color="#E2E8F0" size={24} />
                                )}
                            </TouchableOpacity>
                        ))}
                    </View>

                    <TouchableOpacity
                        style={[styles.submitBtn, selectedOption === null && styles.submitBtnDisabled]}
                        disabled={selectedOption === null}
                    >
                        <Text style={[styles.submitBtnText, selectedOption === null && styles.submitBtnTextDisabled]}>SUBMIT ANSWER</Text>
                    </TouchableOpacity>
                </View>

                {/* Extra spacing at bottom for visibility */}
                <View style={{ height: 40 }} />
            </ScrollView>

            {/* Sticky Footer */}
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
    blueHeader: {
        backgroundColor: '#7FA6E8',
        height: 120,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        zIndex: 10,
    },
    backBtn: {
        padding: 8,
        marginTop: 10,
    },
    headerTitleBox: {
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 20,
        marginTop: 10,
    },
    headerTitle: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1.5,
    },
    scrollView: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    timerSection: {
        alignItems: 'center',
        marginTop: -40,
    },
    timerCircle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: '#7FA6E8',
        borderWidth: 10,
        borderColor: '#F5F9FF',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    timerText: {
        color: '#FFFFFF',
        fontSize: 28,
        fontWeight: '900',
    },
    timerLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 2,
        marginTop: 10,
    },
    questionCard: {
        backgroundColor: '#FFFFFF',
        marginHorizontal: 20,
        marginTop: 20,
        borderRadius: 40,
        padding: 25,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
    },
    caseHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    caseSymbol: {
        fontSize: 32,
        fontWeight: '900',
        color: '#7FA6E8',
        opacity: 0.3,
        marginRight: 8,
    },
    caseLabel: {
        fontSize: 11,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1,
    },
    questionText: {
        fontSize: 18,
        fontWeight: '800',
        color: '#1E293B',
        lineHeight: 26,
        marginBottom: 25,
    },
    optionsContainer: {
        flex: 1,
    },
    optionItem: {
        backgroundColor: '#F8FAFF',
        padding: 18,
        borderRadius: 18,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    optionItemSelected: {
        borderColor: '#E2E8F0',
        backgroundColor: '#FFFFFF',
    },
    optionText: {
        flex: 1,
        fontSize: 14,
        fontWeight: '700',
        color: '#64748B',
        marginRight: 10,
    },
    optionTextSelected: {
        color: '#1E293B',
    },
    submitBtn: {
        backgroundColor: '#7FA6E8',
        height: 65,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 20,
        elevation: 3,
    },
    submitBtnDisabled: {
        backgroundColor: '#EFF6FF',
        elevation: 0,
    },
    submitBtnText: {
        color: '#FFFFFF',
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 1,
    },
    submitBtnTextDisabled: {
        color: '#CBD5E1',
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

export default DailyChallengeScreen;
