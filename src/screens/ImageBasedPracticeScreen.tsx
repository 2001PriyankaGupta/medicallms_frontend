import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, ScrollView, Dimensions, Image } from 'react-native';
import { ChevronLeft, CheckCircle2, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, Maximize2 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const ImageBasedPracticeScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const options = [
        { id: 'A', label: 'Pneumonia' },
        { id: 'B', label: 'Pneumothorax', isCorrect: true },
        { id: 'C', label: 'Pleural Effusion' },
        { id: 'D', label: 'Tuberculosis' },
    ];

    const handleOptionPress = (id: string) => {
        if (!isSubmitted) {
            setSelectedOption(id);
            setIsSubmitted(true);
        }
    };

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
                        <Text style={styles.practiceTitle}>Image-Based</Text>
                        <Text style={styles.hubTitle}>Practice</Text>
                    </View>
                </View>
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                {/* Question Info */}
                <View style={styles.questionInfo}>
                    <Text style={styles.qCount}>QUESTION 1 OF 2</Text>
                    <View style={styles.categoryBadge}>
                        <Text style={styles.categoryText}>RADIOLOGY</Text>
                    </View>
                </View>

                {/* Image Card */}
                <View style={styles.imageCard}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop' }}
                        style={styles.mainImage}
                        resizeMode="cover"
                    />
                    <View style={styles.zoomBtn}>
                        <Maximize2 color="#FFFFFF" size={14} />
                        <Text style={styles.zoomText}>TAP TO ZOOM</Text>
                    </View>
                </View>

                {/* Question Text */}
                <Text style={styles.questionText}>
                    Identify the pathology shown in this X-ray image.
                </Text>

                {/* Options */}
                <View style={styles.optionsList}>
                    {options.map((opt) => {
                        const isSelected = selectedOption === opt.id;
                        const showCorrect = isSubmitted && opt.isCorrect;
                        const showWrong = isSubmitted && isSelected && !opt.isCorrect;

                        return (
                            <TouchableOpacity
                                key={opt.id}
                                style={[
                                    styles.optionCard,
                                    isSelected && styles.selectedOption,
                                    showCorrect && styles.correctOption,
                                    showWrong && styles.wrongOption
                                ]}
                                onPress={() => handleOptionPress(opt.id)}
                                disabled={isSubmitted}
                            >
                                <View style={[
                                    styles.optionIdBox,
                                    isSelected && styles.selectedIdBox,
                                    showCorrect && styles.correctIdBox
                                ]}>
                                    <Text style={[
                                        styles.optionIdText,
                                        isSelected && styles.selectedIdText,
                                        showCorrect && styles.correctIdText
                                    ]}>{opt.id}</Text>
                                </View>
                                <Text style={[
                                    styles.optionLabel,
                                    isSelected && styles.selectedLabelText,
                                    showCorrect && styles.correctLabelText
                                ]}>{opt.label}</Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Explanation (Shows after selection) */}
                {isSubmitted && (
                    <View style={styles.explanationBox}>
                        <View style={styles.explainHeader}>
                            <CheckCircle2 color="#10B981" size={24} />
                            <Text style={styles.explainHeaderText}>CORRECT CHOICE</Text>
                        </View>
                        <Text style={styles.explainBody}>
                            The X-ray shows a collapsed lung with air in the pleural space, characteristic of a pneumothorax.
                        </Text>
                    </View>
                )}

                {/* Next Button */}
                {isSubmitted && (
                    <TouchableOpacity style={styles.nextBtn}>
                        <Text style={styles.nextBtnText}>NEXT IMAGE</Text>
                    </TouchableOpacity>
                )}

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
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
    questionInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    qCount: {
        fontSize: 10,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
    },
    categoryBadge: {
        backgroundColor: '#E0EEFF',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    categoryText: {
        fontSize: 10,
        fontWeight: '900',
        color: '#86ACE3',
    },
    imageCard: {
        borderRadius: 30,
        overflow: 'hidden',
        height: 220,
        backgroundColor: '#FFFFFF',
        elevation: 5,
        marginBottom: 25,
    },
    mainImage: {
        width: '100%',
        height: '100%',
    },
    zoomBtn: {
        position: 'absolute',
        bottom: 15,
        right: 15,
        backgroundColor: 'rgba(0,0,0,0.6)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 10,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
    },
    zoomText: {
        color: '#FFFFFF',
        fontSize: 9,
        fontWeight: '900',
    },
    questionText: {
        fontSize: 20,
        fontWeight: '900',
        color: '#1E293B',
        lineHeight: 28,
        marginBottom: 25,
    },
    optionsList: {
        gap: 12,
    },
    optionCard: {
        backgroundColor: '#FFFFFF',
        height: 70,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        borderWidth: 1,
        borderColor: '#F1F5F9',
        elevation: 2,
    },
    selectedOption: {
        borderColor: '#86ACE3',
        backgroundColor: '#F8FAFF',
    },
    correctOption: {
        borderColor: '#10B981',
        backgroundColor: '#F0FDF4',
        borderWidth: 2,
    },
    wrongOption: {
        borderColor: '#EF4444',
        backgroundColor: '#FEF2F2',
    },
    optionIdBox: {
        width: 38,
        height: 38,
        backgroundColor: '#F8FAFF',
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    selectedIdBox: {
        backgroundColor: '#86ACE3',
    },
    correctIdBox: {
        backgroundColor: '#10B981',
    },
    optionIdText: {
        fontSize: 14,
        fontWeight: '900',
        color: '#CBD5E1',
    },
    selectedIdText: {
        color: '#FFFFFF',
    },
    correctIdText: {
        color: '#FFFFFF',
    },
    optionLabel: {
        fontSize: 15,
        fontWeight: '700',
        color: '#475569',
    },
    selectedLabelText: {
        color: '#1E293B',
    },
    correctLabelText: {
        color: '#065F46',
    },
    explanationBox: {
        backgroundColor: '#F8FAFF',
        borderRadius: 25,
        padding: 20,
        marginTop: 30,
        borderWidth: 1,
        borderColor: '#E0EEFF',
    },
    explainHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        marginBottom: 12,
    },
    explainHeaderText: {
        fontSize: 11,
        fontWeight: '900',
        color: '#1E293B',
        letterSpacing: 1,
    },
    explainBody: {
        fontSize: 12,
        color: '#475569',
        lineHeight: 18,
        fontWeight: '600',
    },
    nextBtn: {
        backgroundColor: '#86ACE3',
        height: 60,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 25,
        elevation: 4,
    },
    nextBtnText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '900',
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

export default ImageBasedPracticeScreen;
