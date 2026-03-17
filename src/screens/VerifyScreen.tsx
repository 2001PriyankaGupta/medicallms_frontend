import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, StatusBar, Keyboard } from 'react-native';
import { ArrowLeft, Shield } from 'lucide-react-native';

const VerifyScreen: React.FC<{ navigation: any, route: any }> = ({ navigation, route }) => {
    const isNewUser = route.params?.isNewUser;
    const [otp, setOtp] = useState(['', '', '', '']);
    const inputs = useRef<TextInput[]>([]);

    const handleOtpChange = (text: string, index: number) => {
        const newOtp = [...otp];
        newOtp[index] = text;
        setOtp(newOtp);

        // Auto focus next input
        if (text && index < 3) {
            inputs.current[index + 1]?.focus();
        }
    };

    const handleKeyPress = (e: any, index: number) => {
        if (e.nativeEvent.key === 'Backspace' && !otp[index] && index > 0) {
            inputs.current[index - 1]?.focus();
        }
    };

    const isOtpComplete = otp.every(digit => digit !== '');

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />
            <ScrollView contentContainerStyle={styles.container}>

                <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                    <ArrowLeft color="#1E293B" size={24} />
                </TouchableOpacity>

                <View style={styles.header}>
                    <Text style={styles.verifyTitle}>Verify</Text>
                    <Text style={styles.linkTitle}>Neural Link</Text>
                    <View style={styles.identifierRow}>
                        <Text style={styles.identifierLabel}>Status: </Text>
                        <Text style={styles.identifierValue}>Awaiting Authorization</Text>
                    </View>
                </View>

                <View style={styles.otpContainer}>
                    {otp.map((digit, index) => (
                        <View key={index} style={[
                            styles.otpBox,
                            digit !== '' && styles.otpBoxFilled,
                            (digit === '' && (index === 0 || otp[index - 1] !== '')) && styles.otpBoxActive
                        ]}>
                            <TextInput
                                ref={(el) => { inputs.current[index] = el as TextInput; }}
                                style={styles.otpInput}
                                maxLength={1}
                                keyboardType="number-pad"
                                value={digit}
                                onChangeText={(text) => handleOtpChange(text, index)}
                                onKeyPress={(e) => handleKeyPress(e, index)}
                                selectionColor="#1E293B"
                            />
                        </View>
                    ))}
                </View>

                <View style={styles.resendContainer}>
                    <Text style={styles.resendText}>RE-SYNC IN </Text>
                    <Text style={styles.timerText}>0:17</Text>
                </View>

                <View style={styles.spacer} />

                <View style={styles.securityBox}>
                    <Shield color="#7FA6E8" size={20} />
                    <Text style={styles.securityText}>
                        Security: Your Medpoint ID will be bound to this hardware.
                    </Text>
                </View>

                <TouchableOpacity
                    style={[styles.button, isOtpComplete && styles.buttonActive]}
                    onPress={() => {
                        if (isOtpComplete) {
                            if (isNewUser) {
                                navigation.navigate('ExamBlueprint');
                            } else {
                                navigation.navigate('Home');
                            }
                        }
                    }}
                    activeOpacity={isOtpComplete ? 0.7 : 1}
                >
                    <Text style={styles.buttonText}>Complete Link</Text>
                </TouchableOpacity>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F5F9FF',
    },
    container: {
        padding: 24,
        flexGrow: 1,
    },
    backButton: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        marginBottom: 40,
    },
    header: {
        marginBottom: 40,
    },
    verifyTitle: {
        fontSize: 40,
        fontWeight: '900',
        color: '#1E293B',
    },
    linkTitle: {
        fontSize: 40,
        fontWeight: '900',
        color: '#7FA6E8',
        marginTop: -10,
    },
    identifierRow: {
        flexDirection: 'row',
        marginTop: 20,
    },
    identifierLabel: {
        fontSize: 18,
        color: '#64748B',
    },
    identifierValue: {
        fontSize: 18,
        color: '#1E293B',
        fontWeight: '700',
    },
    otpContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 40,
    },
    otpBox: {
        width: '22%',
        height: 80,
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    otpBoxActive: {
        borderColor: '#7FA6E8',
        borderWidth: 2,
    },
    otpBoxFilled: {
        borderColor: '#7FA6E8',
        backgroundColor: '#F8FAFF',
    },
    otpInput: {
        fontSize: 32,
        fontWeight: '900',
        color: '#1E293B',
        textAlign: 'center',
        width: '100%',
        height: '100%',
    },
    resendContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 30,
    },
    resendText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1,
    },
    timerText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#1E293B',
    },
    spacer: {
        flex: 1,
    },
    securityBox: {
        flexDirection: 'row',
        backgroundColor: 'rgba(127, 166, 232, 0.05)',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(127, 166, 232, 0.1)',
        marginBottom: 30,
        alignItems: 'center',
    },
    securityText: {
        flex: 1,
        fontSize: 14,
        color: '#64748B',
        marginLeft: 12,
        lineHeight: 20,
    },
    button: {
        backgroundColor: 'rgba(127, 166, 232, 0.3)',
        height: 85,
        borderRadius: 30,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    buttonActive: {
        backgroundColor: '#7FA6E8',
        elevation: 4,
        shadowColor: '#7FA6E8',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    buttonText: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: '800',
    },
});

export default VerifyScreen;
