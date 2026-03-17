import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions, TextInput, Modal, Image } from 'react-native';
import { ChevronLeft, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, Wallet, Check, CheckCircle2 } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

const SessionDetailsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [purpose, setPurpose] = useState('Doubt Clearing');
    const [sessionType, setSessionType] = useState('VIDEO');
    const [showSuccess, setShowSuccess] = useState(false);

    const handleConfirm = () => {
        setShowSuccess(true);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.topHeader}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>SESSION DETAILS</Text>
                <View style={{ width: 28 }} />
            </View>

            <View style={styles.header}>
                <Text style={styles.title}>Session</Text>
                <Text style={styles.subTitle}>Details</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionLabel}>PURPOSE OF APPOINTMENT</Text>
                {['Doubt Clearing', 'Concept Explanation', 'Exam Strategy'].map((item) => (
                    <TouchableOpacity
                        key={item}
                        style={[styles.purposeCard, purpose === item && styles.purposeCardActive]}
                        onPress={() => setPurpose(item)}
                    >
                        <Text style={[styles.purposeText, purpose === item && styles.purposeTextActive]}>{item}</Text>
                    </TouchableOpacity>
                ))}

                <Text style={styles.sectionLabel}>BRIEF DESCRIPTION</Text>
                <View style={styles.inputBox}>
                    <TextInput
                        placeholder="e.g. Need help with Ventricular System flow chart."
                        placeholderTextColor="#94A3B8"
                        multiline
                        style={styles.textInput}
                    />
                </View>

                <Text style={styles.sectionLabel}>SESSION TYPE</Text>
                <View style={styles.typeContainer}>
                    {['VIDEO', 'AUDIO', 'CHAT'].map((type) => (
                        <TouchableOpacity
                            key={type}
                            style={[styles.typeBtn, sessionType === type && styles.typeBtnActive]}
                            onPress={() => setSessionType(type)}
                        >
                            <Text style={[styles.typeText, sessionType === type && styles.typeTextActive]}>{type}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.planCard}>
                    <View style={styles.walletIcon}>
                        <Wallet color="#FFFFFF" size={24} />
                    </View>
                    <View>
                        <Text style={styles.planLabel}>PLAN: PRO MEMBER</Text>
                        <Text style={styles.planValue}>1 Free Session Remaining</Text>
                    </View>
                </View>

                <TouchableOpacity style={styles.confirmBtn} onPress={handleConfirm}>
                    <Text style={styles.confirmBtnText}>CONFIRM & BOOK SESSION</Text>
                </TouchableOpacity>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Success Modal */}
            <Modal transparent visible={showSuccess} animationType="fade">
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.successIconBox}>
                            <Check color="#FFFFFF" size={40} strokeWidth={3} />
                        </View>
                        <Text style={styles.successTitle}>Appointment Confirmed!</Text>
                        <Text style={styles.successDesc}>
                            Your session is scheduled for 25th Oct at 09:00 AM. A join link has been added to your schedule.
                        </Text>
                        <TouchableOpacity
                            style={styles.backDashBtn}
                            onPress={() => {
                                setShowSuccess(false);
                                navigation.navigate('Home');
                            }}
                        >
                            <Text style={styles.backDashText}>BACK TO DASHBOARD</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Footer */}
            <View style={styles.footer}>
                <TouchableOpacity style={styles.footerItem} onPress={() => navigation.navigate('Home')}>
                    <HomeIcon color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>HOME</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
                    <Antenna color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>LIVE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
                    <CheckSquare color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>PRACTICE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
                    <Bot color="#FFFFFF" size={24} opacity={0.6} />
                    <Text style={styles.footerText}>AI CORE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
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
    sectionLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: 1,
        marginBottom: 15,
        marginLeft: 5,
        opacity: 0.8,
    },
    purposeCard: {
        backgroundColor: '#FFFFFF',
        height: 60,
        borderRadius: 15,
        justifyContent: 'center',
        paddingHorizontal: 20,
        marginBottom: 10,
        elevation: 1,
    },
    purposeCardActive: {
        borderWidth: 1,
        borderColor: '#7FA6E8',
        backgroundColor: '#F8FAFF',
    },
    purposeText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
    },
    purposeTextActive: {
        color: '#7FA6E8',
    },
    inputBox: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        padding: 15,
        height: 120,
        borderWidth: 1,
        borderColor: '#E2E8F0',
        marginBottom: 30,
    },
    textInput: {
        fontSize: 14,
        color: '#1E293B',
        fontWeight: '600',
        height: '100%',
        textAlignVertical: 'top',
    },
    typeContainer: {
        flexDirection: 'row',
        backgroundColor: '#F1F5F9',
        borderRadius: 15,
        padding: 5,
        marginBottom: 30,
    },
    typeBtn: {
        flex: 1,
        height: 45,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    typeBtnActive: {
        backgroundColor: '#7FA6E8',
        elevation: 2,
    },
    typeText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#64748B',
    },
    typeTextActive: {
        color: '#FFFFFF',
    },
    planCard: {
        backgroundColor: '#7FA6E8',
        borderRadius: 30,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        opacity: 0.8,
    },
    walletIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: 'rgba(255, 255, 255, 0.2)',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    planLabel: {
        fontSize: 10,
        fontWeight: '800',
        color: '#FFFFFF',
        opacity: 0.8,
    },
    planValue: {
        fontSize: 16,
        fontWeight: '800',
        color: '#FFFFFF',
        marginTop: 2,
    },
    confirmBtn: {
        backgroundColor: '#7FA6E8',
        height: 60,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    confirmBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(245, 249, 255, 0.95)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    modalContent: {
        width: width * 0.85,
        alignItems: 'center',
        padding: 30,
    },
    successIconBox: {
        width: 80,
        height: 80,
        borderRadius: 25,
        backgroundColor: '#7FA6E8',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 25,
        elevation: 8,
        shadowColor: '#7FA6E8',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
    },
    successTitle: {
        fontSize: 28,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 15,
        textAlign: 'center',
    },
    successDesc: {
        fontSize: 14,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 22,
        marginBottom: 40,
        paddingHorizontal: 5,
    },
    backDashBtn: {
        backgroundColor: '#7FA6E8',
        width: '100%',
        height: 60,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
    },
    backDashText: {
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

export default SessionDetailsScreen;
