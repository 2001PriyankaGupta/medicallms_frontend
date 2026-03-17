import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, StatusBar, Alert } from 'react-native';
import { ArrowLeft, Zap } from 'lucide-react-native';

const FinalVerificationScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />
            <View style={styles.topBar}>
                <View style={styles.progressBar}>
                    <View style={styles.progressFill} />
                </View>
            </View>

            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.mainTitle}>Final</Text>
                    <Text style={styles.subTitle}>Verification</Text>
                    <Text style={styles.stepText}>STEP 3 OF 3 • PROFILE MASTERY</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>MOBILE NUMBER</Text>
                    <View style={styles.phoneInputContainer}>
                        <View style={styles.countryCode}>
                            <Text style={styles.countryCodeText}>+91</Text>
                        </View>
                        <TextInput
                            style={styles.phoneInput}
                            placeholder="9876543210"
                            placeholderTextColor="#94A3B8"
                            keyboardType="phone-pad"
                        />
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionLabel}>AGE</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: 24"
                            placeholderTextColor="#94A3B8"
                            keyboardType="numeric"
                        />
                    </View>
                </View>

                <View style={styles.spacer} />

                <View style={styles.footerRow}>
                    <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                        <ArrowLeft color="#1E293B" size={24} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={styles.confirmButton}
                        onPress={() => Alert.alert(
                            'Success',
                            'Profile Synced Successfully!',
                            [{ text: 'OK', onPress: () => navigation.replace('Home') }]
                        )}
                    >
                        <Text style={styles.confirmButtonText}>Sync Profile</Text>
                        <Zap color="#FFFFFF" size={20} fill="#FFFFFF" />
                    </TouchableOpacity>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F5F9FF',
    },
    topBar: {
        paddingHorizontal: 24,
        paddingTop: 10,
    },
    progressBar: {
        height: 6,
        backgroundColor: 'rgba(127, 166, 232, 0.1)',
        borderRadius: 3,
        width: '100%',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#7FA6E8',
        borderRadius: 3,
        width: '100%',
    },
    container: {
        padding: 24,
        flexGrow: 1,
    },
    header: {
        marginTop: 40,
        marginBottom: 40,
    },
    mainTitle: {
        fontSize: 40,
        fontWeight: '300',
        color: '#1E293B',
    },
    subTitle: {
        fontSize: 48,
        fontWeight: '900',
        color: '#7FA6E8',
        marginTop: -10,
    },
    stepText: {
        fontSize: 12,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: 2,
        marginTop: 10,
    },
    section: {
        marginBottom: 20,
    },
    sectionLabel: {
        fontSize: 12,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: 1.5,
        marginBottom: 16,
    },
    phoneInputContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        height: 80,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 20,
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    countryCode: {
        borderRightWidth: 1,
        borderRightColor: '#E2E8F0',
        paddingRight: 15,
        marginRight: 15,
    },
    countryCodeText: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
    },
    phoneInput: {
        flex: 1,
        fontSize: 20,
        color: '#1E293B',
        fontWeight: '700',
        letterSpacing: 1,
    },
    inputContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        height: 80,
        paddingHorizontal: 20,
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: '#E2E8F0',
    },
    input: {
        fontSize: 18,
        color: '#1E293B',
        fontWeight: '700',
    },
    spacer: {
        flex: 1,
    },
    footerRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    backButton: {
        width: 85,
        height: 85,
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    confirmButton: {
        backgroundColor: '#7FA6E8',
        height: 85,
        width: '70%',
        borderRadius: 30,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
    },
    confirmButtonText: {
        color: '#FFFFFF',
        fontSize: 24,
        fontWeight: '800',
        marginRight: 8,
    },
});

export default FinalVerificationScreen;
