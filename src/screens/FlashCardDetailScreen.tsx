import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, Zap, Share2, Bookmark, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const FlashCardDetailScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Flashcard Detail</Text>
                <TouchableOpacity style={styles.shareBtn}>
                    <Share2 color="#1E293B" size={22} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Flashcard Card */}
                <View style={styles.flashCard}>
                    <View style={styles.cardHeader}>
                        <View style={styles.tagBadge}>
                            <Text style={styles.tagText}>PHYSIOLOGY • NEURO</Text>
                        </View>
                        <View style={styles.iconBox}>
                            <Zap color="#7FA6E8" size={20} fill="#7FA6E8" />
                        </View>
                    </View>

                    <Text style={styles.mainTitle}>Wernicke Encephalopathy</Text>

                    <View style={styles.contentSection}>
                        <Text style={styles.contentText}>
                            Wernicke Encephalopathy is characterized by the classic triad: Ataxia, Ophthalmoplegia, and Confusion. It is caused by Thiamine (B1) deficiency, typically in chronic alcoholism.
                        </Text>

                        <View style={styles.importantNote}>
                            <Text style={styles.noteTitle}>CRITICAL REMINDER</Text>
                            <Text style={styles.noteText}>
                                Administer Thiamine BEFORE Glucose to prevent worsening of the metabolic crisis. Glucose infusion can precipitate Wernicke's in a thiamine-deficient patient.
                            </Text>
                        </View>

                        <Text style={styles.sectionHeading}>Clinical Features:</Text>
                        <View style={styles.bulletRow}>
                            <View style={styles.bullet} />
                            <Text style={styles.bulletText}>Ocular findings: Nystagmus, Abducens nerve palsy.</Text>
                        </View>
                        <View style={styles.bulletRow}>
                            <View style={styles.bullet} />
                            <Text style={styles.bulletText}>Gait Ataxia: Wide-based gait.</Text>
                        </View>
                        <View style={styles.bulletRow}>
                            <View style={styles.bullet} />
                            <Text style={styles.bulletText}>Encephalopathy: Disorientation / Delirium.</Text>
                        </View>
                    </View>

                    <TouchableOpacity style={styles.bookmarkActionBtn}>
                        <Bookmark color="#FFFFFF" size={20} />
                        <Text style={styles.bookmarkActionText}>SAVE TO MY FLASHCARDS</Text>
                    </TouchableOpacity>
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
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 20,
    },
    backBtn: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '900',
        color: '#1E293B',
    },
    shareBtn: {
        padding: 5,
    },
    scrollContent: {
        paddingHorizontal: 24,
    },
    flashCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 30,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 12 },
        shadowOpacity: 0.1,
        shadowRadius: 20,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 25,
    },
    tagBadge: {
        backgroundColor: '#F0F7FF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
    },
    tagText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 1,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        backgroundColor: '#F8FAFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    mainTitle: {
        fontSize: 28,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 20,
    },
    contentSection: {
        marginBottom: 30,
    },
    contentText: {
        fontSize: 16,
        color: '#475569',
        lineHeight: 26,
        fontWeight: '500',
    },
    importantNote: {
        backgroundColor: '#FEF2F2',
        borderRadius: 20,
        padding: 20,
        marginVertical: 25,
        borderLeftWidth: 4,
        borderLeftColor: '#EF4444',
    },
    noteTitle: {
        fontSize: 11,
        fontWeight: '900',
        color: '#EF4444',
        letterSpacing: 1,
        marginBottom: 8,
    },
    noteText: {
        fontSize: 14,
        color: '#B91C1C',
        lineHeight: 22,
        fontWeight: '600',
    },
    sectionHeading: {
        fontSize: 18,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 15,
        marginTop: 10,
    },
    bulletRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
        paddingRight: 15,
    },
    bullet: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#7FA6E8',
        marginRight: 15,
    },
    bulletText: {
        fontSize: 15,
        color: '#475569',
        fontWeight: '500',
        lineHeight: 22,
    },
    bookmarkActionBtn: {
        backgroundColor: '#7FA6E8',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        height: 65,
        borderRadius: 20,
        elevation: 3,
        marginTop: 10,
    },
    bookmarkActionText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        marginLeft: 10,
        letterSpacing: 1,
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
        justifyContent: 'center',
    },
    footerText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
        marginTop: 5,
        opacity: 0.6,
    },
});

export default FlashCardDetailScreen;
