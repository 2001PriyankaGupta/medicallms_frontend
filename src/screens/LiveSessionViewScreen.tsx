import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions, ImageBackground, Image, Modal, TextInput, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { ChevronLeft, Users, Zap, MessageSquare, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, ShieldCheck, Activity, X, Send } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

const LiveSessionViewScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [chatModalVisible, setChatModalVisible] = useState(false);
    const [message, setMessage] = useState('');

    const chatData = [
        { name: 'Dr. Amit', msg: 'The ECG masterclass was amazing!', time: '2m ago' },
        { name: 'Dr. Sarah', msg: 'Is the foramen ovale part of this...', time: '1m ago' },
        { name: 'Dr. Vikram', msg: 'Great insight into neuro anatomy.', time: 'Just now' },
        { name: 'Dr. Priya', msg: 'Will we get the notes after this session?', time: 'Just now' },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false} bounces={false}>
                {/* Live Stream Header / Video Area */}
                <ImageBackground
                    source={{ uri: 'https://images.unsplash.com/photo-1588196749597-9ff075ee6b5b?q=80&w=800' }}
                    style={styles.videoPlaceholder}
                >
                    <View style={styles.overlay}>
                        <View style={styles.badgesWrapper}>
                            <View style={styles.topBadgesRow}>
                                <View style={[styles.statusBadge, { backgroundColor: '#EF4444' }]}>
                                    <View style={styles.dot} />
                                    <Text style={styles.badgeText}>LIVE</Text>
                                </View>
                                <View style={[styles.statusBadge, { backgroundColor: 'rgba(0,0,0,0.5)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' }]}>
                                    <Activity color="#FFFFFF" size={10} />
                                    <Text style={styles.badgeText}>AUTO RECORDING</Text>
                                </View>
                            </View>

                            <View style={styles.bottomBadgesRow}>
                                <View style={[styles.statusBadge, { backgroundColor: 'rgba(0,0,0,0.5)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)' }]}>
                                    <ShieldCheck color="#FFFFFF" size={10} />
                                    <Text style={styles.badgeText}>VERIFYING</Text>
                                </View>
                                <View style={[styles.statusBadge, { backgroundColor: '#3B82F6' }]}>
                                    <Activity color="#FFFFFF" size={10} />
                                    <Text style={styles.badgeText}>HD MODE</Text>
                                </View>
                            </View>
                        </View>

                        {/* Custom Back Button overlay */}
                        <TouchableOpacity
                            style={styles.floatingBack}
                            onPress={() => navigation.goBack()}
                        >
                            <ChevronLeft color="#FFFFFF" size={24} />
                        </TouchableOpacity>
                    </View>
                </ImageBackground>

                {/* Content Section */}
                <View style={styles.contentContainer}>
                    <View style={styles.badgeRow}>
                        <View style={styles.subjectBadge}>
                            <Text style={styles.subjectText}>NEURO ANATOMY</Text>
                        </View>
                        <View style={styles.topicBadge}>
                            <Text style={styles.topicText}>TOPIC 1.4</Text>
                        </View>
                    </View>

                    <Text style={styles.mainTitle}>Cranial Nerves &{"\n"}Foramina: The Deep Dive</Text>

                    {/* Instructor Card */}
                    <View style={styles.instructorCard}>
                        <Image
                            source={{ uri: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=200' }}
                            style={styles.instructorImage}
                        />
                        <View>
                            <Text style={styles.instructorName}>Dr. Anand Sharma</Text>
                            <Text style={styles.instructorTitle}>ASSOCIATE PROFESSOR</Text>
                        </View>
                    </View>

                    {/* Stats Row */}
                    <View style={styles.statsRow}>
                        <View style={styles.statCard}>
                            <Zap color="#1E293B" size={24} fill="#1E293B" />
                            <Text style={styles.statLabel}>DATA SAVER</Text>
                        </View>
                        <View style={styles.statCard}>
                            <Users color="#7FA6E8" size={24} fill="#7FA6E8" strokeWidth={0} />
                            <Text style={styles.statValue}>1,240 WATCHING</Text>
                        </View>
                    </View>

                    {/* Discussion Section */}
                    <TouchableOpacity
                        style={styles.discussionSection}
                        onPress={() => setChatModalVisible(true)}
                        activeOpacity={0.8}
                    >
                        <View style={styles.discussionHeader}>
                            <View style={styles.discussionTitleRow}>
                                <View style={styles.msgIconBox}>
                                    <MessageSquare color="#7FA6E8" size={18} fill="#7FA6E8" />
                                </View>
                                <Text style={styles.discussionTitle}>DISCUSSION</Text>
                            </View>
                            <Text style={styles.expandText}>Expand</Text>
                        </View>

                        <View style={styles.chatListPreview}>
                            <View style={styles.chatItem}>
                                <Text style={styles.chatName}>Dr. Amit:</Text>
                                <Text style={styles.chatText}>The ECG masterclass was amazing!</Text>
                            </View>
                            <View style={styles.chatItem}>
                                <Text style={styles.chatName}>Dr. Sarah:</Text>
                                <Text style={styles.chatText}>Is the foramen ovale part of this...</Text>
                            </View>
                        </View>
                    </TouchableOpacity>

                    <View style={{ height: 120 }} />
                </View>
            </ScrollView>

            {/* Discussion Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={chatModalVisible}
                onRequestClose={() => setChatModalVisible(false)}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.modalOverlay}
                >
                    <Pressable style={styles.modalBgPress} onPress={() => setChatModalVisible(false)} />
                    <View style={styles.modalContainer}>
                        <View style={styles.modalHandle} />
                        <View style={styles.modalHeader}>
                            <View style={styles.modalHeaderTitleRow}>
                                <MessageSquare color="#1E293B" size={20} fill="#1E293B" />
                                <Text style={styles.modalTitle}>Live Discussion</Text>
                            </View>
                            <TouchableOpacity onPress={() => setChatModalVisible(false)} style={styles.closeBtn}>
                                <X color="#1E293B" size={20} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={styles.fullChatList} showsVerticalScrollIndicator={false}>
                            {chatData.map((item, index) => (
                                <View key={index} style={styles.fullChatItem}>
                                    <View style={styles.chatAvatarBox}>
                                        <Text style={styles.avatarInitials}>{item.name.charAt(4)}</Text>
                                    </View>
                                    <View style={styles.chatContent}>
                                        <View style={styles.chatMeta}>
                                            <Text style={styles.chatAuthor}>{item.name}</Text>
                                            <Text style={styles.chatTime}>{item.time}</Text>
                                        </View>
                                        <Text style={styles.chatBody}>{item.msg}</Text>
                                    </View>
                                </View>
                            ))}
                        </ScrollView>

                        <View style={styles.inputArea}>
                            <View style={styles.textInputBox}>
                                <TextInput
                                    style={styles.chatInput}
                                    placeholder="Type your message..."
                                    placeholderTextColor="#94A3B8"
                                    value={message}
                                    onChangeText={setMessage}
                                />
                                <TouchableOpacity style={styles.sendBtn}>
                                    <Send color="#FFFFFF" size={18} />
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </KeyboardAvoidingView>
            </Modal>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Home')}>
                    <HomeIcon color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>HOME</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('LiveSchedules')}>
                    <Antenna color="#FFFFFF" size={24} />
                    <Text style={styles.footerTextActive}>LIVE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('PracticeHub')}>
                    <CheckSquare color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>PRACTICE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
                    <Bot color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>AI CORE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('PerformanceAnalysis')}>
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
    container: {
        flex: 1,
    },
    videoPlaceholder: {
        width: width,
        height: height * 0.38,
        justifyContent: 'flex-start',
        paddingTop: 50,
    },
    overlay: {
        flex: 1,
        paddingHorizontal: 20,
        paddingVertical: 20,
        backgroundColor: 'rgba(0,0,0,0.1)',
    },
    badgesWrapper: {
        gap: 10,
    },
    topBadgesRow: {
        flexDirection: 'row',
        gap: 10,
    },
    bottomBadgesRow: {
        flexDirection: 'row',
        gap: 10,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        gap: 6,
    },
    dot: {
        width: 6,
        height: 6,
        borderRadius: 3,
        backgroundColor: '#FFFFFF',
    },
    badgeText: {
        color: '#FFFFFF',
        fontSize: 8,
        fontWeight: '900',
        letterSpacing: 1,
    },
    floatingBack: {
        position: 'absolute',
        top: 20,
        left: 20,
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: 'rgba(0,0,0,0.3)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    contentContainer: {
        flex: 1,
        backgroundColor: '#F5F9FF',
        borderTopLeftRadius: 50,
        borderTopRightRadius: 50,
        marginTop: -50,
        paddingHorizontal: 25,
        paddingTop: 40,
    },
    badgeRow: {
        flexDirection: 'row',
        gap: 10,
        marginBottom: 15,
    },
    subjectBadge: {
        backgroundColor: '#E0EEFF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    subjectText: {
        color: '#7FA6E8',
        fontSize: 9,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    topicBadge: {
        backgroundColor: '#86ACE3',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    topicText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    mainTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#1E293B',
        lineHeight: 38,
        letterSpacing: -0.5,
        marginBottom: 25,
    },
    instructorCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        padding: 12,
        alignSelf: 'flex-start',
        marginBottom: 35,
        borderWidth: 1,
        borderColor: 'rgba(127, 166, 232, 0.1)',
        elevation: 2,
    },
    instructorImage: {
        width: 46,
        height: 46,
        borderRadius: 15,
        marginRight: 15,
    },
    instructorName: {
        fontSize: 16,
        fontWeight: '800',
        color: '#1E293B',
    },
    instructorTitle: {
        fontSize: 8,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 35,
        gap: 15,
    },
    statCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    statLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: 12,
        letterSpacing: 1,
    },
    statValue: {
        fontSize: 10,
        fontWeight: '900',
        color: '#475569',
        marginTop: 12,
        letterSpacing: 0.5,
    },
    discussionSection: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 25,
        elevation: 2,
    },
    discussionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    discussionTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    msgIconBox: {
        width: 36,
        height: 36,
        borderRadius: 12,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    discussionTitle: {
        fontSize: 13,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
    },
    expandText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#CBD5E1',
    },
    chatListPreview: {
        gap: 10,
    },
    chatItem: {
        flexDirection: 'row',
        gap: 8,
    },
    chatName: {
        fontSize: 12,
        fontWeight: '900',
        color: '#1E293B',
    },
    chatText: {
        fontSize: 12,
        fontWeight: '600',
        color: '#64748B',
        flex: 1,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(30,41,59,0.5)',
        justifyContent: 'flex-end',
    },
    modalBgPress: {
        flex: 1,
    },
    modalContainer: {
        backgroundColor: '#F5F9FF',
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        height: height * 0.7,
        paddingHorizontal: 25,
        paddingBottom: 30,
    },
    modalHandle: {
        width: 40,
        height: 4,
        backgroundColor: '#E2E8F0',
        borderRadius: 2,
        alignSelf: 'center',
        marginVertical: 15,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },
    modalHeaderTitleRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    modalTitle: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    closeBtn: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    fullChatList: {
        flex: 1,
        marginBottom: 20,
    },
    fullChatItem: {
        flexDirection: 'row',
        marginBottom: 20,
        gap: 15,
    },
    chatAvatarBox: {
        width: 40,
        height: 40,
        borderRadius: 15,
        backgroundColor: '#E0EEFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatarInitials: {
        fontSize: 16,
        fontWeight: '900',
        color: '#7FA6E8',
    },
    chatContent: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 20,
        elevation: 1,
    },
    chatMeta: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 6,
    },
    chatAuthor: {
        fontSize: 13,
        fontWeight: '800',
        color: '#1E293B',
    },
    chatTime: {
        fontSize: 9,
        color: '#94A3B8',
        fontWeight: '700',
    },
    chatBody: {
        fontSize: 13,
        color: '#475569',
        lineHeight: 18,
        fontWeight: '500',
    },
    inputArea: {
        paddingTop: 10,
    },
    textInputBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 15,
        height: 60,
        elevation: 3,
    },
    chatInput: {
        flex: 1,
        fontSize: 14,
        fontWeight: '600',
        color: '#1E293B',
    },
    sendBtn: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#7FA6E8',
        alignItems: 'center',
        justifyContent: 'center',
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

export default LiveSessionViewScreen;
