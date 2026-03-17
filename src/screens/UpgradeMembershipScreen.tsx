import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, Crown, Check, Diamond, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const UpgradeMembershipScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const plans = [
        {
            title: 'MedAI Pro',
            price: '₹2,499',
            period: '/ year',
            features: ['Full Question Bank', 'Custom Mock Tests', 'AI Performance Analysis'],
            color: '#7FA6E8',
            isCurrent: true
        },
        {
            title: 'MedAI Elite',
            price: '₹5,999',
            period: '/ year',
            features: ['Live Mentor Sessions', 'AI 2.0 Core Generator', 'Personalized Study Plan', 'Hardcopy Notes'],
            color: '#1E293B',
            isElite: true
        }
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>UPGRADE MEMBERSHIP</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                <View style={styles.titleSection}>
                    <Text style={styles.myText}>Elevate your</Text>
                    <Text style={styles.profileText}>Learning</Text>
                </View>

                {plans.map((plan, index) => (
                    <View key={index} style={[styles.planCard, plan.isElite && styles.eliteCard]}>
                        {plan.isElite && (
                            <View style={styles.eliteBadge}>
                                <Diamond color="#FFFFFF" size={12} fill="#FFFFFF" />
                                <Text style={styles.eliteBadgeText}>MOST POPULAR</Text>
                            </View>
                        )}

                        <View style={styles.planHeader}>
                            <View style={[styles.iconBox, { backgroundColor: plan.isElite ? 'rgba(255,255,255,0.1)' : '#F0F7FF' }]}>
                                <Crown color={plan.isElite ? '#FFFFFF' : '#7FA6E8'} size={24} />
                            </View>
                            <View>
                                <Text style={[styles.planTitle, plan.isElite && { color: '#FFFFFF' }]}>{plan.title}</Text>
                                <View style={styles.priceRow}>
                                    <Text style={[styles.priceText, plan.isElite && { color: '#FFFFFF' }]}>{plan.price}</Text>
                                    <Text style={[styles.periodText, plan.isElite && { color: 'rgba(255,255,255,0.6)' }]}>{plan.period}</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.featuresList}>
                            {plan.features.map((feature, fIndex) => (
                                <View key={fIndex} style={styles.featureItem}>
                                    <View style={[styles.checkCircle, plan.isElite && { backgroundColor: 'rgba(255,255,255,0.2)' }]}>
                                        <Check color={plan.isElite ? '#FFFFFF' : '#7FA6E8'} size={14} />
                                    </View>
                                    <Text style={[styles.featureText, plan.isElite && { color: '#FFFFFF' }]}>{feature}</Text>
                                </View>
                            ))}
                        </View>

                        <TouchableOpacity
                            style={[styles.planBtn, plan.isElite ? styles.eliteBtn : styles.proBtn]}
                            disabled={plan.isCurrent}
                        >
                            <Text style={[styles.planBtnText, plan.isElite && { color: '#1E293B' }]}>
                                {plan.isCurrent ? 'CURRENT PLAN' : 'UPGRADE NOW'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                ))}

                <View style={{ height: 100 }} />
            </ScrollView>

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
    planCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        marginBottom: 25,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
    },
    eliteCard: {
        backgroundColor: '#1E293B',
    },
    eliteBadge: {
        position: 'absolute',
        top: 25,
        right: 30,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        backgroundColor: '#7FA6E8',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    eliteBadgeText: {
        color: '#FFFFFF',
        fontSize: 8,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    planHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20,
        marginBottom: 35,
    },
    iconBox: {
        width: 60,
        height: 60,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    planTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'baseline',
        gap: 4,
    },
    priceText: {
        fontSize: 28,
        fontWeight: '900',
        color: '#1E293B',
    },
    periodText: {
        fontSize: 14,
        fontWeight: '600',
        color: '#94A3B8',
    },
    featuresList: {
        marginBottom: 35,
        gap: 15,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    checkCircle: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#F0F7FF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    featureText: {
        fontSize: 15,
        fontWeight: '600',
        color: '#475569',
    },
    planBtn: {
        height: 65,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
    },
    proBtn: {
        backgroundColor: '#F1F5F9',
    },
    eliteBtn: {
        backgroundColor: '#FFFFFF',
    },
    planBtnText: {
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1,
        color: '#94A3B8',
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

export default UpgradeMembershipScreen;
