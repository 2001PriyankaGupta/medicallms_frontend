import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, FileText, Shield, Scale, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const TermsPrivacyScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>TERMS & PRIVACY</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.titleSection}>
                    <Text style={styles.myText}>Legal</Text>
                    <Text style={styles.profileText}>Archive</Text>
                </View>

                {/* Content Sections */}
                <View style={styles.contentCard}>
                    <View style={styles.sectionHeadingRow}>
                        <Shield color="#7FA6E8" size={20} />
                        <Text style={styles.sectionHeading}>Privacy Policy</Text>
                    </View>
                    <Text style={styles.bodyText}>
                        Your data security is our priority. Metadata AI uses end-to-end encryption for all patient-related medical case data. We do not share your individual progress with third parties without explicit consent.
                    </Text>

                    <View style={styles.divider} />

                    <View style={styles.sectionHeadingRow}>
                        <Scale color="#7FA6E8" size={20} />
                        <Text style={styles.sectionHeading}>Terms of Use</Text>
                    </View>
                    <Text style={styles.bodyText}>
                        By using MedAI LMS, you agree to our academic integrity policies. Content provided within the platform is for educational purposes only and should not be used for clinical diagnosis without professional medical consultation.
                    </Text>

                    <View style={styles.divider} />

                    <View style={styles.sectionHeadingRow}>
                        <FileText color="#7FA6E8" size={20} />
                        <Text style={styles.sectionHeading}>Data Usage</Text>
                    </View>
                    <Text style={styles.bodyText}>
                        We analyze usage patterns to improve our Adaptive Learning algorithms. This data is anonymized and aggregated to provide better insights for the entire medical student community.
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
        height: 60,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
    },
    backBtn: {
        padding: 8,
    },
    headerTitle: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 2,
    },
    scrollContent: {
        paddingHorizontal: 25,
    },
    titleSection: {
        marginTop: 20,
        marginBottom: 35,
    },
    myText: {
        fontSize: 32,
        fontWeight: '300',
        color: '#1E293B',
    },
    profileText: {
        fontSize: 42,
        fontWeight: '900',
        color: '#1E293B',
        marginTop: -8,
    },
    contentCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    sectionHeadingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        marginBottom: 15,
    },
    sectionHeading: {
        fontSize: 18,
        fontWeight: '900',
        color: '#1E293B',
    },
    bodyText: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 22,
        fontWeight: '500',
    },
    divider: {
        height: 1,
        backgroundColor: '#F1F5F9',
        marginVertical: 25,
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
});

export default TermsPrivacyScreen;
