import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, HelpCircle, MessageSquare, Phone, Mail, Globe, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const HelpSupportScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>HELP & SUPPORT</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.titleSection}>
                    <Text style={styles.myText}>How can we</Text>
                    <Text style={styles.profileText}>Help You?</Text>
                </View>

                {/* Support Options */}
                <View style={styles.supportGrid}>
                    <TouchableOpacity style={styles.supportCard}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F9FF' }]}>
                            <MessageSquare color="#7FA6E8" size={24} />
                        </View>
                        <Text style={styles.supportLabel}>Live Chat</Text>
                        <Text style={styles.supportSub}>Instant response</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.supportCard}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0FDF4' }]}>
                            <Phone color="#10B981" size={24} />
                        </View>
                        <Text style={styles.supportLabel}>Call Support</Text>
                        <Text style={styles.supportSub}>9 AM - 6 PM</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.supportCard}>
                        <View style={[styles.iconBox, { backgroundColor: '#FEF2F2' }]}>
                            <Mail color="#EF4444" size={24} />
                        </View>
                        <Text style={styles.supportLabel}>Email Us</Text>
                        <Text style={styles.supportSub}>support@medai.com</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.supportCard}>
                        <View style={[styles.iconBox, { backgroundColor: '#F5F3FF' }]}>
                            <Globe color="#8B5CF6" size={24} />
                        </View>
                        <Text style={styles.supportLabel}>Visit FAQ</Text>
                        <Text style={styles.supportSub}>Knowledge base</Text>
                    </TouchableOpacity>
                </View>

                {/* FAQ Section */}
                <Text style={styles.sectionTitle}>Frequently Asked</Text>
                <View style={styles.faqList}>
                    {[
                        'How to reset my password?',
                        'How to upgrade my plan?',
                        'Can I use on multiple devices?',
                        'Where can I find offline videos?'
                    ].map((q, i) => (
                        <TouchableOpacity key={i} style={styles.faqItem}>
                            <Text style={styles.faqText}>{q}</Text>
                            <ChevronLeft color="#CBD5E1" size={18} style={{ transform: [{ rotate: '180deg' }] }} />
                        </TouchableOpacity>
                    ))}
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
    supportGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
        marginBottom: 40,
    },
    supportCard: {
        width: (width - 65) / 2,
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        padding: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    supportLabel: {
        fontSize: 16,
        fontWeight: '800',
        color: '#1E293B',
        marginBottom: 4,
    },
    supportSub: {
        fontSize: 10,
        fontWeight: '600',
        color: '#94A3B8',
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 20,
    },
    faqList: {
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        paddingHorizontal: 20,
    },
    faqItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#F8FAFF',
    },
    faqText: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1E293B',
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

export default HelpSupportScreen;
