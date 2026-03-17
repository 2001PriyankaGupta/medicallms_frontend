import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions, Image } from 'react-native';
import { ChevronLeft, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, Briefcase, CheckCircle2 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const ChooseExpertScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const experts = [
        {
            id: 1,
            name: 'Dr. Anand Sharma',
            expertise: 'ANATOMY & NEUROSCIENCES',
            experience: '12+ YEARS',
            status: 'AVAILABLE',
            statusColor: '#10B981',
            desc: 'Ex-AIIMS Resident, Specialist in Clinical Anatomy.',
            image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=200'
        },
        {
            id: 2,
            name: 'Dr. Sarah Johnson',
            expertise: 'INTERNAL MEDICINE',
            experience: '15+ YEARS',
            status: 'BUSY',
            statusColor: '#F59E0B',
            desc: 'Pioneer in Integrative Medical Pedagogy.',
            image: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200'
        },
        {
            id: 3,
            name: 'Dr. Vikram Mehra',
            expertise: 'PHARMACOLOGY & TOXICOLOGY',
            experience: '8+ YEARS',
            status: 'AVAILABLE',
            statusColor: '#10B981',
            desc: 'Gold Medalist in MD Pharma, Mnemonic expert.',
            image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=200'
        }
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <View style={styles.topHeader}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>CHOOSE EXPERT</Text>
                <View style={{ width: 28 }} />
            </View>

            <View style={styles.header}>
                <Text style={styles.title}>Choose Your</Text>
                <Text style={styles.subTitle}>Expert</Text>
            </View>

            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
                {experts.map((expert) => (
                    <View key={expert.id} style={styles.expertCard}>
                        <View style={styles.cardHeader}>
                            <View style={styles.avatarWrap}>
                                <Image source={{ uri: expert.image }} style={styles.avatar} />
                                <View style={[styles.statusDot, { backgroundColor: expert.statusColor }]} />
                            </View>
                            <View style={styles.expertMainInfo}>
                                <Text style={styles.expertName}>{expert.name}</Text>
                                <Text style={styles.expertiseText}>{expert.expertise}</Text>
                                <View style={styles.metaRow}>
                                    <View style={styles.metaItem}>
                                        <Briefcase color="#1E293B" size={12} />
                                        <Text style={styles.metaText}>{expert.experience}</Text>
                                    </View>
                                    <View style={styles.metaItem}>
                                        <CheckCircle2 color={expert.statusColor} size={12} />
                                        <Text style={[styles.metaText, { color: expert.statusColor }]}>{expert.status}</Text>
                                    </View>
                                </View>
                            </View>
                        </View>

                        <Text style={styles.expertDesc}>{expert.desc}</Text>

                        <TouchableOpacity
                            style={[styles.bookBtn, expert.status !== 'AVAILABLE' && styles.bookBtnDisabled]}
                            onPress={() => expert.status === 'AVAILABLE' && navigation.navigate('SelectSlot')}
                            disabled={expert.status !== 'AVAILABLE'}
                        >
                            <Text style={styles.bookBtnText}>
                                {expert.status === 'AVAILABLE' ? 'BOOK APPOINTMENT' : 'CURRENTLY UNAVAILABLE'}
                            </Text>
                        </TouchableOpacity>
                    </View>
                ))}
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
    expertCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        padding: 18,
        marginBottom: 15,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.03,
        shadowRadius: 15,
    },
    cardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
    },
    avatarWrap: {
        position: 'relative',
        marginRight: 15,
    },
    avatar: {
        width: 64,
        height: 64,
        borderRadius: 20,
    },
    statusDot: {
        width: 14,
        height: 14,
        borderRadius: 7,
        borderWidth: 2,
        borderColor: '#FFFFFF',
        position: 'absolute',
        bottom: -2,
        right: -2,
    },
    expertMainInfo: {
        flex: 1,
    },
    expertName: {
        fontSize: 18,
        fontWeight: '800',
        color: '#1E293B',
    },
    expertiseText: {
        fontSize: 9,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 0.5,
        marginTop: 2,
    },
    metaRow: {
        flexDirection: 'row',
        marginTop: 6,
    },
    metaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 12,
    },
    metaText: {
        fontSize: 10,
        fontWeight: '800',
        color: '#1E293B',
        marginLeft: 4,
    },
    expertDesc: {
        fontSize: 12,
        color: '#64748B',
        lineHeight: 18,
        marginBottom: 15,
    },
    bookBtn: {
        backgroundColor: '#7FA6E8',
        height: 50,
        borderRadius: 15,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
    },
    bookBtnDisabled: {
        backgroundColor: '#F1F5F9',
        elevation: 0,
    },
    bookBtnText: {
        color: '#FFFFFF',
        fontSize: 11,
        fontWeight: '900',
        letterSpacing: 0.5,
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

export default ChooseExpertScreen;
