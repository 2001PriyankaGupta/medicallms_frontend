import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions, TextInput, KeyboardAvoidingView, Platform, Animated } from 'react-native';
import { ChevronLeft, Brain, Mic, Send, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, Sparkles } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const AICoreScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [messages, setMessages] = useState<{ id: number, text: string, sender: 'user' | 'ai' }[]>([]);
    const [inputText, setInputText] = useState('');
    const scrollViewRef = useRef<ScrollView>(null);

    const suggestions = [
        "Explain last MCQ",
        "Mnemonic: Nerves",
        "Clinical context"
    ];

    const handleSend = () => {
        if (inputText.trim() === '') return;

        const newMessage = {
            id: Date.now(),
            text: inputText,
            sender: 'user' as const
        };

        setMessages([...messages, newMessage]);
        setInputText('');

        // Auto-scroll to bottom
        setTimeout(() => {
            scrollViewRef.current?.scrollToEnd({ animated: true });
        }, 100);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <KeyboardAvoidingView
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
                style={{ flex: 1 }}
            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <ChevronLeft color="#1E293B" size={28} />
                    </TouchableOpacity>
                    <View style={styles.headerCenter}>
                        <Text style={styles.mainTitle}>AI Medical</Text>
                        <Text style={styles.consultantTitle}>Consultant</Text>

                        <View style={styles.activePillContainer}>
                            <Text style={styles.activeLabel}>ACTIVE:</Text>
                            <View style={styles.activePill}>
                                <View style={styles.pillDot} />
                                <Text style={styles.pillText}>Neuroanatomy • Cardiology</Text>
                            </View>
                        </View>
                    </View>
                </View>

                <ScrollView
                    ref={scrollViewRef}
                    style={styles.container}
                    contentContainerStyle={styles.scrollContent}
                    showsVerticalScrollIndicator={false}
                >
                    {messages.length === 0 ? (
                        <View style={styles.welcomeSection}>
                            {/* Central Icon */}
                            <View style={styles.brainIconWrapper}>
                                <View style={styles.brainIconContainer}>
                                    <Brain color="#7FA6E8" size={48} />
                                </View>
                            </View>

                            <Text style={styles.tutorActiveText}>Neural Tutor Active</Text>
                            <Text style={styles.tutorDesc}>
                                I'm tracking your neuroanatomy modules. Need a clinical case walkthrough?
                            </Text>

                            {/* Suggestions */}
                            <View style={styles.suggestionsContainer}>
                                {suggestions.map((item, index) => (
                                    <TouchableOpacity key={index} style={styles.suggestionChip}>
                                        <Text style={styles.suggestionText}>{item}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>
                    ) : (
                        <View style={styles.chatArea}>
                            {messages.map((msg) => (
                                <View
                                    key={msg.id}
                                    style={[
                                        styles.messageRow,
                                        msg.sender === 'user' ? styles.userRow : styles.aiRow
                                    ]}
                                >
                                    <View style={[
                                        styles.messageBubble,
                                        msg.sender === 'user' ? styles.userBubble : styles.aiBubble
                                    ]}>
                                        <Text style={[
                                            styles.messageText,
                                            msg.sender === 'user' ? styles.userText : styles.aiText
                                        ]}>
                                            {msg.text}
                                        </Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    )}
                </ScrollView>

                {/* Input Bar */}
                <View style={styles.inputBarWrapper}>
                    <View style={styles.inputBarContainer}>
                        <TouchableOpacity style={styles.micBtn}>
                            <Mic color="#FFFFFF" size={20} />
                        </TouchableOpacity>

                        <TextInput
                            style={styles.textInput}
                            placeholder="Query the AI Core..."
                            placeholderTextColor="#94A3B8"
                            value={inputText}
                            onChangeText={setInputText}
                            onSubmitEditing={handleSend}
                        />

                        <TouchableOpacity style={styles.sendBtn} onPress={handleSend}>
                            <Send color="#FFFFFF" size={20} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Footer Placeholder for height */}
                <View style={{ height: 90 }} />
            </KeyboardAvoidingView>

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
                <TouchableOpacity style={styles.footerItem}>
                    <View style={styles.activeFooterCircle}>
                        <Bot color="#7FA6E8" size={24} />
                    </View>
                    <Text style={styles.footerTextActive}>AI CORE</Text>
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
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    backBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        marginBottom: 20,
    },
    headerCenter: {
        justifyContent: 'center',
    },
    mainTitle: {
        fontSize: 34,
        fontWeight: '300',
        color: '#1E293B',
    },
    consultantTitle: {
        fontSize: 42,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -10,
    },
    activePillContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 15,
    },
    activeLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 1,
        marginRight: 10,
    },
    activePill: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    pillDot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#7FA6E8',
        marginRight: 8,
    },
    pillText: {
        fontSize: 11,
        fontWeight: '700',
        color: '#475569',
    },
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    welcomeSection: {
        alignItems: 'center',
        marginTop: 60,
    },
    brainIconWrapper: {
        width: 120,
        height: 120,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    brainIconContainer: {
        width: 100,
        height: 100,
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 10,
        shadowColor: '#7FA6E8',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.15,
        shadowRadius: 20,
    },
    tutorActiveText: {
        fontSize: 24,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 10,
    },
    tutorDesc: {
        fontSize: 14,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 30,
        marginBottom: 35,
        fontWeight: '500',
    },
    suggestionsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 10,
    },
    suggestionChip: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    suggestionText: {
        fontSize: 12,
        fontWeight: '700',
        color: '#7FA6E8',
    },
    chatArea: {
        paddingTop: 10,
    },
    messageRow: {
        width: '100%',
        marginBottom: 15,
        flexDirection: 'row',
    },
    userRow: {
        justifyContent: 'flex-end',
    },
    aiRow: {
        justifyContent: 'flex-start',
    },
    messageBubble: {
        maxWidth: '80%',
        paddingHorizontal: 20,
        paddingVertical: 15,
        borderRadius: 25,
    },
    userBubble: {
        backgroundColor: '#86ACE3',
        borderBottomRightRadius: 5,
        elevation: 4,
        shadowColor: '#86ACE3',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    aiBubble: {
        backgroundColor: '#FFFFFF',
        borderBottomLeftRadius: 5,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    messageText: {
        fontSize: 15,
        lineHeight: 22,
        fontWeight: '700',
    },
    userText: {
        color: '#FFFFFF',
    },
    aiText: {
        color: '#1E293B',
    },
    inputBarWrapper: {
        paddingHorizontal: 20,
        paddingBottom: 10,
    },
    inputBarContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 5,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
    },
    micBtn: {
        width: 55,
        height: 55,
        borderRadius: 27.5,
        backgroundColor: '#86ACE3',
        alignItems: 'center',
        justifyContent: 'center',
    },
    textInput: {
        flex: 1,
        height: 55,
        paddingHorizontal: 15,
        fontSize: 16,
        color: '#1E293B',
        fontWeight: '600',
    },
    sendBtn: {
        width: 55,
        height: 55,
        borderRadius: 27.5,
        backgroundColor: '#E2E8F0',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 2,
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

export default AICoreScreen;
