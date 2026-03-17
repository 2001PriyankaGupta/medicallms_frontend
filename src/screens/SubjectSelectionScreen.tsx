import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { ChevronLeft, Heart, Dna, Microscope, Pill, Settings as Gear, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, BookOpen } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const SubjectSelectionScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const subjects = [
        { name: 'Anatomy', topics: 18, progress: 85, icon: <BookOpen color="#7FA6E8" size={28} />, color: '#F0F7FF' },
        { name: 'Physiology', topics: 15, progress: 72, icon: <Heart color="#EF4444" size={28} />, color: '#FFF1F1' },
        { name: 'Biochemistry', topics: 12, progress: 68, icon: <Dna color="#8B5CF6" size={28} />, color: '#F5F3FF' },
        { name: 'Pathology', topics: 20, progress: 92, icon: <Microscope color="#10B981" size={28} />, color: '#ECFDF5' },
        { name: 'Pharmacology', topics: 22, progress: 55, icon: <Pill color="#3B82F6" size={28} />, color: '#EFF6FF' },
        { name: 'Microbiology', topics: 14, progress: 64, icon: <Gear color="#F59E0B" size={28} />, color: '#FFFBEB' },
    ];

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            {/* Header */}
            <View style={styles.header}>
                <View style={styles.headerLeft}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                        <ChevronLeft color="#1E293B" size={28} />
                    </TouchableOpacity>
                    <View style={styles.titleBox}>
                        <Text style={styles.practiceTitle}>Practice</Text>
                        <Text style={styles.hubTitle}>Hub</Text>
                    </View>
                </View>
                <View style={styles.aiLimitBadge}>
                    <Text style={styles.aiLimitText}>AI LIMIT <Text style={styles.aiLimitCount}>2/3</Text></Text>
                </View>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <Text style={styles.sectionLabel}>SELECT SUBJECT</Text>

                <View style={styles.grid}>
                    {subjects.map((subject, index) => (
                        <TouchableOpacity
                            key={index}
                            style={styles.subjectCard}
                            onPress={() => navigation.navigate('SubjectTopics', { subject: subject })}
                        >
                            <View style={[styles.iconBox, { backgroundColor: subject.color }]}>
                                {subject.icon}
                            </View>
                            <Text style={styles.subjectName}>{subject.name}</Text>
                            <View style={styles.statsRow}>
                                <Text style={styles.topicsText}>{subject.topics} TOPICS</Text>
                                <Text style={styles.progressText}>{subject.progress}%</Text>
                            </View>
                            <View style={styles.progressBg}>
                                <View style={[styles.progressFill, { width: `${subject.progress}%` }]} />
                            </View>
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
                    <CheckSquare color="#FFFFFF" size={24} />
                    <Text style={styles.footerTextActive}>PRACTICE</Text>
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
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 10,
        paddingBottom: 25,
    },
    headerLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backBtn: {
        width: 45,
        height: 45,
        borderRadius: 22.5,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        marginRight: 15,
    },
    titleBox: {
        justifyContent: 'center',
    },
    practiceTitle: {
        fontSize: 22,
        fontWeight: '900',
        color: '#1E293B',
    },
    hubTitle: {
        fontSize: 22,
        fontWeight: '300',
        color: '#94A3B8',
        marginTop: -5,
    },
    aiLimitBadge: {
        backgroundColor: '#FFFFFF',
        paddingHorizontal: 15,
        paddingVertical: 10,
        borderRadius: 25,
        elevation: 2,
    },
    aiLimitText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#94A3B8',
        letterSpacing: 0.5,
    },
    aiLimitCount: {
        color: '#7FA6E8',
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
    sectionLabel: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 2,
        marginBottom: 20,
        opacity: 0.6,
    },
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
    },
    subjectCard: {
        width: (width - 55) / 2,
        backgroundColor: '#FFFFFF',
        borderRadius: 35,
        padding: 20,
        marginBottom: 20,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
    },
    iconBox: {
        width: 55,
        height: 55,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 20,
    },
    subjectName: {
        fontSize: 17,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 5,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    topicsText: {
        fontSize: 9,
        fontWeight: '800',
        color: '#94A3B8',
    },
    progressText: {
        fontSize: 9,
        fontWeight: '900',
        color: '#7FA6E8',
    },
    progressBg: {
        height: 5,
        backgroundColor: '#F1F5F9',
        borderRadius: 2.5,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: '#7FA6E8',
        borderRadius: 2.5,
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

export default SubjectSelectionScreen;
