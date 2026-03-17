import React from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Brain, ChevronRight } from 'lucide-react-native';

const LoginScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />
            <ScrollView contentContainerStyle={styles.container}>

                <View style={styles.iconWrapper}>
                    <LinearGradient
                        colors={['#4CB8C4', '#3CD3AD']}
                        style={styles.iconContainer}
                    >
                        <Brain color="#FFFFFF" size={40} />
                    </LinearGradient>
                </View>

                <View style={styles.header}>
                    <Text style={styles.synapseText}>SYNAPSE</Text>
                    <Text style={styles.medpointText}>MEDPOINT</Text>
                    <Text style={styles.tagline}>Next-gen medical preparation platform.</Text>
                </View>

                <View style={styles.formContainer}>
                    <Text style={styles.label}>IDENTITY ACCESS</Text>
                    <View style={styles.inputContainer}>
                        <TextInput
                            style={styles.input}
                            placeholder="Email or Student ID"
                            placeholderTextColor="#94A3B8"
                        />
                    </View>

                    <View style={styles.infoBox}>
                        <Text style={styles.infoText}>
                            <Text style={styles.infoBold}>End-to-End Encryption: </Text>
                            Your learning metrics and medical profile are secured using military-grade AES-256 device binding.
                        </Text>
                    </View>

                    <TouchableOpacity
                        style={styles.syncButton}
                        onPress={() => navigation.navigate('Verify')}
                    >
                        <Text style={styles.syncButtonText}>Initialize Sync</Text>
                        <ChevronRight color="#FFFFFF" size={24} />
                    </TouchableOpacity>

                    <View style={styles.footer}>
                        <Text style={styles.footerText}>NEW ASPIRANT? </Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                            <Text style={styles.createAccountText}>CREATE ACCOUNT</Text>
                        </TouchableOpacity>
                    </View>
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
    container: {
        padding: 24,
        flexGrow: 1,
    },
    iconWrapper: {
        marginTop: 40,
        marginBottom: 40,
    },
    iconContainer: {
        width: 80,
        height: 80,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: '#3CD3AD',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 6,
    },
    header: {
        marginBottom: 60,
    },
    synapseText: {
        fontSize: 56,
        fontWeight: '900',
        color: 'rgba(127, 166, 232, 0.1)', // Lightened
        marginBottom: -25,
        letterSpacing: 2,
    },
    medpointText: {
        fontSize: 56,
        fontWeight: '900',
        color: '#7FA6E8', // Lightened blue
        letterSpacing: 1,
    },
    tagline: {
        fontSize: 18,
        color: '#94A3B8',
        marginTop: 10,
        fontWeight: '500',
    },
    formContainer: {
        flex: 1,
    },
    label: {
        fontSize: 12,
        fontWeight: '700',
        color: '#7FA6E8',
        letterSpacing: 1.5,
        marginBottom: 12,
    },
    inputContainer: {
        backgroundColor: '#FFFFFF',
        borderRadius: 25,
        height: 60,
        justifyContent: 'center',
        paddingHorizontal: 25,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        marginBottom: 24,
    },
    input: {
        fontSize: 18,
        color: '#1E293B',
        fontWeight: '600',
    },
    infoBox: {
        backgroundColor: 'rgba(127, 166, 232, 0.05)',
        borderRadius: 20,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(127, 166, 232, 0.1)',
        marginBottom: 30,
    },
    infoText: {
        fontSize: 14,
        lineHeight: 20,
        color: '#94A3B8',
    },
    infoBold: {
        color: '#7FA6E8',
        fontWeight: '700',
    },
    syncButton: {
        backgroundColor: '#7FA6E8', // Lightened blue
        flexDirection: 'row',
        height: 80,
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 4,
        shadowColor: '#7FA6E8',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    syncButtonText: {
        color: '#FFFFFF',
        fontSize: 22,
        fontWeight: '700',
        marginRight: 8,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: 30,
        marginBottom: 40,
    },
    footerText: {
        fontSize: 14,
        fontWeight: '700',
        color: '#1E293B',
    },
    createAccountText: {
        fontSize: 14,
        fontWeight: '700',
        color: 'rgba(127, 166, 232, 0.8)',
        textDecorationLine: 'underline',
    },
});

export default LoginScreen;
