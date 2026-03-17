import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions, Pressable, Image } from 'react-native';
import { X, Clock, Flag, Lightbulb, ChevronLeft, ChevronRight, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, Brain } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

const MockExamScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [currentQuestion, setCurrentQuestion] = useState(2);
    const totalQuestions = 4;

    const options = [
        { id: 'A', text: 'Ductus venosus' },
        { id: 'B', text: 'Left umbilical vein' },
        { id: 'C', text: 'Right umbilical vein' },
        { id: 'D', text: 'Urachus' },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

            {/* Header (Colored) */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
                    <X color="#FFFFFF" size={24} />
                </TouchableOpacity>
                <View style={styles.headerInfo}>
                    <Text style={[styles.adaptiveText, { color: '#FFFFFF', opacity: 0.9 }]}>ADAPTIVE CORE</Text>
                    <Text style={[styles.skillIndex, { color: '#FFFFFF' }]}>SKILL INDEX: 107</Text>
                </View>
                <View style={styles.timerContainer}>
                    <Clock color="#FFFFFF" size={14} />
                    <Text style={styles.timerText}>9:12</Text>
                </View>
                <TouchableOpacity style={styles.submitTopBtn}>
                    <Text style={styles.submitTopBtnText}>SUBMIT</Text>
                </TouchableOpacity>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Mode & Difficulty */}
                <View style={styles.modeRow}>
                    <View style={styles.modeCard}>
                        <View style={styles.modeIconBox}>
                            <Image
                                source={{ uri: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=100' }}
                                style={styles.modeIcon}
                            />
                        </View>
                        <View>
                            <Text style={styles.modeTitle}>NORMAL MODE</Text>
                            <Text style={styles.modeDesc}>Standard adaptive learning.</Text>
                        </View>
                    </View>
                    <View style={styles.difficultyCard}>
                        <Text style={styles.difficultyLabel}>DIFFICULTY</Text>
                        <Text style={styles.difficultyValue}>INTERMEDIATE</Text>
                    </View>
                </View>

                {/* Question Info */}
                <View style={styles.questionMeta}>
                    <Text style={styles.questionCount}>QUESTION {currentQuestion} OF {totalQuestions}</Text>
                    <TouchableOpacity style={styles.flagBtn}>
                        <Flag color="#CBD5E1" size={16} />
                        <Text style={styles.flagText}>Flag</Text>
                    </TouchableOpacity>
                </View>

                {/* Question Content */}
                <View style={styles.questionCard}>
                    <Text style={styles.questionText}>
                        The ligamentum teres is a remnant of which fetal structure?
                    </Text>

                    <View style={styles.optionsList}>
                        {options.map((option) => (
                            <TouchableOpacity
                                key={option.id}
                                style={[
                                    styles.optionItem,
                                    selectedOption === option.id && styles.selectedOption
                                ]}
                                onPress={() => setSelectedOption(option.id)}
                            >
                                <View style={[
                                    styles.optionIndexBox,
                                    selectedOption === option.id && styles.selectedOptionIndex
                                ]}>
                                    <Text style={[
                                        styles.optionIndexText,
                                        selectedOption === option.id && styles.selectedOptionText
                                    ]}>{option.id}</Text>
                                </View>
                                <Text style={[
                                    styles.optionText,
                                    selectedOption === option.id && styles.selectedOptionLabel
                                ]}>{option.text}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    {/* Hint & Skip */}
                    <View style={styles.actionRow}>
                        <TouchableOpacity style={styles.hintBtn}>
                            <Lightbulb color="#94A3B8" size={18} />
                            <Text style={styles.hintText}>SHOW HINT</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.skipBtn}>
                            <Text style={styles.skipText}>SKIP</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Bottom Navigation Buttons (Now Scrollable) */}
                <View style={styles.bottomNavButtons}>
                    {currentQuestion === 2 && (
                        <TouchableOpacity style={styles.prevBtn} onPress={() => setCurrentQuestion(1)}>
                            <Text style={styles.prevBtnText}>PREVIOUS</Text>
                        </TouchableOpacity>
                    )}
                    <View style={styles.centerDot} />
                    <TouchableOpacity style={styles.nextBtn} onPress={() => setCurrentQuestion(prev => Math.min(prev + 1, totalQuestions))}>
                        <Text style={styles.nextBtnText}>NEXT</Text>
                    </TouchableOpacity>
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
        height: 75,
        backgroundColor: '#86ACE3',
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        elevation: 5,
        borderBottomLeftRadius: 30,
        borderBottomRightRadius: 30,
    },
    closeBtn: {
        padding: 5,
    },
    headerInfo: {
        flex: 1,
        marginLeft: 15,
    },
    adaptiveText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#86ACE3',
        letterSpacing: 1,
    },
    skillIndex: {
        fontSize: 9,
        fontWeight: '800',
        color: '#1E293B',
    },
    timerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.2)',
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderRadius: 15,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.3)',
        marginRight: 15,
    },
    timerText: {
        fontSize: 13,
        fontWeight: '800',
        color: '#FFFFFF',
        marginLeft: 6,
    },
    submitTopBtn: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 18,
        paddingVertical: 8,
        borderRadius: 12,
    },
    submitTopBtnText: {
        color: '#86ACE3',
        fontSize: 11,
        fontWeight: '900',
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
        paddingTop: 25,
    },
    modeRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 30,
    },
    modeCard: {
        flex: 1,
        backgroundColor: '#F3F8FF',
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#D0E1FF',
        padding: 15,
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 10,
    },
    modeIconBox: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 12,
        overflow: 'hidden',
    },
    modeIcon: {
        width: 24,
        height: 24,
    },
    modeTitle: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
    },
    modeDesc: {
        fontSize: 8,
        fontWeight: '700',
        color: '#64748B',
    },
    difficultyCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 15,
        width: 100,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 1,
    },
    difficultyLabel: {
        fontSize: 8,
        fontWeight: '900',
        color: '#CBD5E1',
    },
    difficultyValue: {
        fontSize: 9,
        fontWeight: '900',
        color: '#86ACE3',
    },
    questionMeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    questionCount: {
        fontSize: 11,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
    },
    flagBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    flagText: {
        fontSize: 11,
        fontWeight: '900',
        color: '#CBD5E1',
    },
    questionCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
        elevation: 4,
    },
    questionText: {
        fontSize: 22,
        fontWeight: '800',
        color: '#1E293B',
        lineHeight: 30,
        marginBottom: 35,
    },
    optionsList: {
        gap: 15,
        marginBottom: 35,
    },
    optionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8FAFF',
        borderRadius: 25,
        padding: 15,
        paddingHorizontal: 20,
    },
    selectedOption: {
        backgroundColor: '#7FA6E810',
        borderWidth: 1,
        borderColor: '#7FA6E8',
    },
    optionIndexBox: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
        elevation: 1,
    },
    selectedOptionIndex: {
        backgroundColor: '#7FA6E8',
    },
    optionIndexText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#94A3B8',
    },
    selectedOptionText: {
        color: '#FFFFFF',
    },
    optionText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#475569',
    },
    selectedOptionLabel: {
        color: '#1E293B',
    },
    actionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        gap: 15,
    },
    hintBtn: {
        flex: 2,
        backgroundColor: '#F8FAFF',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 60,
        borderRadius: 20,
        gap: 10,
    },
    hintText: {
        fontSize: 11,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    skipBtn: {
        flex: 1,
        backgroundColor: '#F1F5F9',
        alignItems: 'center',
        justifyContent: 'center',
        height: 60,
        borderRadius: 20,
    },
    skipText: {
        fontSize: 11,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 0.5,
    },
    bottomNavButtons: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 0,
        marginTop: 30,
        backgroundColor: 'transparent',
    },
    prevBtn: {
        backgroundColor: '#F1F5F9',
        flex: 1,
        height: 65,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 10,
    },
    prevBtnText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
    },
    centerDot: {
        width: 60,
        height: 60,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E0EEFF',
        marginHorizontal: 10,
    },
    nextBtn: {
        backgroundColor: '#86ACE3',
        flex: 1,
        height: 65,
        borderRadius: 22,
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
        elevation: 3,
    },
    nextBtnText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: 1,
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

export default MockExamScreen;
