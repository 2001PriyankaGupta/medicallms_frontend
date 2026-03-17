import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { X, Cpu, CheckCircle2, AlertCircle, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const AdaptiveRoutineScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [selectedOption, setSelectedOption] = useState<string | null>('C');

    const options = [
        { id: 'A', text: 'Option A' },
        { id: 'B', text: 'Option B' },
        { id: 'C', text: 'Option C', isWrong: true },
        { id: 'D', text: 'Option D', isCorrect: true },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <X color="#1E293B" size={24} />
                </TouchableOpacity>
                <View style={styles.badge}>
                    <Text style={styles.badgeText}>ADAPTIVE MCQS</Text>
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Step Indicator */}
                <View style={styles.stepContainer}>
                    <View style={styles.stepIconBox}>
                        <Cpu color="#7FA6E8" size={20} />
                    </View>
                    <View style={styles.stepTitleGroup}>
                        <Text style={styles.stepText}>STEP 1 OF 4</Text>
                        <View style={styles.stepDots}>
                            <View style={[styles.dot, styles.activeDot]} />
                            <View style={styles.dot} />
                            <View style={styles.dot} />
                            <View style={styles.dot} />
                        </View>
                    </View>
                </View>

                {/* Question Progress Bar */}
                <View style={styles.progressBarBg}>
                    <View style={styles.progressBarFill} />
                </View>

                {/* Question Card */}
                <View style={styles.questionCard}>
                    <View style={styles.questionHeader}>
                        <Text style={styles.questionCount}>QUESTION 1 OF 20</Text>
                        <View style={styles.difficultyBadge}>
                            <Text style={styles.difficultyText}>EASY</Text>
                        </View>
                    </View>

                    <Text style={styles.questionTitle}>
                        Clinical scenario related to General Medicine - Case 1: A patient presents with classic symptoms of...
                    </Text>

                    {/* Options */}
                    <View style={styles.optionsContainer}>
                        {options.map((opt) => {
                            const isSelected = selectedOption === opt.id;
                            const showResult = selectedOption !== null;

                            let borderColor = '#F1F5F9';
                            let bgColor = '#FFFFFF';
                            if (showResult) {
                                if (opt.isCorrect) {
                                    borderColor = '#10B981';
                                    bgColor = '#F0FDF4';
                                } else if (isSelected && opt.isWrong) {
                                    borderColor = '#EF4444';
                                    bgColor = '#FEF2F2';
                                }
                            }

                            return (
                                <TouchableOpacity
                                    key={opt.id}
                                    style={[styles.optionItem, { borderColor, backgroundColor: bgColor }]}
                                    onPress={() => setSelectedOption(opt.id)}
                                >
                                    <View style={styles.optionLetterBox}>
                                        <Text style={[styles.optionLetter, showResult && opt.isCorrect && { color: '#10B981' }, isSelected && opt.isWrong && { color: '#EF4444' }]}>{opt.id}</Text>
                                    </View>
                                    <Text style={styles.optionText}>{opt.text}</Text>
                                    {showResult && opt.isCorrect && <CheckCircle2 color="#10B981" size={18} />}
                                    {isSelected && opt.isWrong && <AlertCircle color="#EF4444" size={18} />}
                                </TouchableOpacity>
                            );
                        })}
                    </View>

                    {/* Explanation */}
                    <View style={styles.explanationBox}>
                        <Text style={styles.explanationTitle}>CLINICAL EXPLANATION</Text>
                        <Text style={styles.explanationText}>
                            High-yield explanation focusing on the core mechanism and clinical pearls.
                        </Text>
                    </View>

                    {/* Continue Button */}
                    <TouchableOpacity style={styles.continueBtn}>
                        <Text style={styles.continueBtnText}>CONTINUE ROUTINE</Text>
                    </TouchableOpacity>
                </View>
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
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 10,
        paddingBottom: 15,
    },
    badge: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    badgeText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 0.5,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 100,
    },
    stepContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
    },
    stepIconBox: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    stepTitleGroup: {
        flex: 1,
    },
    stepText: {
        fontSize: 18,
        fontWeight: '900',
        color: '#1E293B',
    },
    stepDots: {
        flexDirection: 'row',
        marginTop: 5,
    },
    dot: {
        width: 25,
        height: 4,
        borderRadius: 2,
        backgroundColor: '#E2E8F0',
        marginRight: 6,
    },
    activeDot: {
        backgroundColor: '#7FA6E8',
    },
    progressBarBg: {
        height: 4,
        backgroundColor: '#E2E8F0',
        borderRadius: 2,
        marginTop: 25,
        marginBottom: 25,
    },
    progressBarFill: {
        width: '10%',
        height: '100%',
        backgroundColor: '#7FA6E8',
        borderRadius: 2,
    },
    questionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 24,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
    },
    questionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    questionCount: {
        fontSize: 11,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    difficultyBadge: {
        backgroundColor: '#F0FDF4',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 8,
    },
    difficultyText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#10B981',
    },
    questionTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
        lineHeight: 30,
        marginBottom: 30,
    },
    optionsContainer: {
        gap: 12,
        marginBottom: 30,
    },
    optionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        borderRadius: 20,
        borderWidth: 1.5,
    },
    optionLetterBox: {
        width: 32,
        height: 32,
        borderRadius: 8,
        backgroundColor: '#F8FAFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    optionLetter: {
        fontSize: 14,
        fontWeight: '900',
        color: '#94A3B8',
    },
    optionText: {
        flex: 1,
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
    },
    explanationBox: {
        backgroundColor: '#F8FAFF',
        borderRadius: 20,
        padding: 20,
        marginBottom: 25,
    },
    explanationTitle: {
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1,
        marginBottom: 8,
    },
    explanationText: {
        fontSize: 13,
        color: '#64748B',
        lineHeight: 20,
        fontWeight: '600',
    },
    continueBtn: {
        backgroundColor: '#86ACE3',
        height: 60,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
    },
    continueBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1.5,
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
        justifyContent: 'center',
    },
    footerText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 5,
        opacity: 0.6,
    },
});

export default AdaptiveRoutineScreen;
