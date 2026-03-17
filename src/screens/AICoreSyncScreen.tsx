import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, Animated, Dimensions, ScrollView, Easing } from 'react-native';
import { ChevronLeft, Sparkles, Brain, Loader2, CheckCircle2, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3 } from 'lucide-react-native';

const { width } = Dimensions.get('window');

const AICoreSyncScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [syncProgress, setSyncProgress] = useState(0);
    const [currentStep, setCurrentStep] = useState(0);
    const spinValue = new Animated.Value(0);

    const steps = [
        "Analyzing your past performance...",
        "Scanning 19 medical subjects...",
        "Identifying high-yield clinical gaps...",
        "Synchronizing AI Adaptive Core...",
        "Generating clinical set 1.0..."
    ];

    useEffect(() => {
        // Continuous rotation for AI icon
        Animated.loop(
            Animated.timing(spinValue, {
                toValue: 1,
                duration: 3000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();

        // Simulate Progress
        const interval = setInterval(() => {
            setSyncProgress(prev => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 50);

        // Update steps based on progress
        const stepInterval = setInterval(() => {
            setCurrentStep(prev => (prev < steps.length - 1 ? prev + 1 : prev));
        }, 1200);

        return () => {
            clearInterval(interval);
            clearInterval(stepInterval);
        };
    }, []);

    const spin = spinValue.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '360deg'],
    });

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>AI Core Generator</Text>
            </View>

            <View style={styles.content}>
                <View style={styles.centerSection}>
                    {/* Animated AI Icon */}
                    <View style={styles.iconContainer}>
                        <Animated.View style={{ transform: [{ rotate: spin }] }}>
                            <View style={styles.outerCircle}>
                                <Sparkles color="#7FA6E8" size={60} />
                            </View>
                        </Animated.View>
                        <View style={styles.innerIcon}>
                            <Brain color="#86ACE3" size={40} fill="#86ACE3" opacity={0.2} />
                        </View>
                    </View>

                    <Text style={styles.syncTitle}>Initializing Sync</Text>
                    <Text style={styles.syncSubtitle}>Crafting your personalized clinical set</Text>

                    {/* Progress Bar Container */}
                    <View style={styles.progressContainer}>
                        <View style={styles.progressBarWrapper}>
                            <View style={[styles.progressBar, { width: `${syncProgress}%` }]} />
                        </View>
                        <Text style={styles.progressText}>{syncProgress}%</Text>
                    </View>
                </View>

                {/* Steps List */}
                <ScrollView style={styles.stepsList} showsVerticalScrollIndicator={false}>
                    {steps.map((step, index) => (
                        <View key={index} style={styles.stepItem}>
                            {index < currentStep ? (
                                <CheckCircle2 color="#10B981" size={20} />
                            ) : index === currentStep ? (
                                <Loader2 color="#86ACE3" size={20} style={styles.spinning} />
                            ) : (
                                <View style={styles.pendingDot} />
                            )}
                            <Text style={[
                                styles.stepText,
                                index < currentStep && styles.completedStep,
                                index === currentStep && styles.activeStep
                            ]}>
                                {step}
                            </Text>
                        </View>
                    ))}
                </ScrollView>

                {/* Action Button (Shows when complete) */}
                <View style={styles.bottomAction}>
                    <TouchableOpacity
                        style={[styles.launchBtn, syncProgress < 100 && styles.disabledBtn]}
                        disabled={syncProgress < 100}
                        onPress={() => navigation.navigate('MockExam')}
                    >
                        <Text style={styles.launchBtnText}>LAUNCH CLINICAL SET</Text>
                    </TouchableOpacity>
                </View>
            </View>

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
                <TouchableOpacity style={styles.footerItem}>
                    <CheckSquare color="#FFFFFF" size={24} />
                    <Text style={styles.footerTextActive}>PRACTICE</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.footerItem}>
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
        paddingHorizontal: 15,
    },
    backBtn: {
        padding: 5,
    },
    headerTitle: {
        fontSize: 16,
        fontWeight: '900',
        color: '#1E293B',
        marginLeft: 15,
        letterSpacing: 0.5,
    },
    content: {
        flex: 1,
        paddingHorizontal: 30,
    },
    centerSection: {
        alignItems: 'center',
        marginTop: 40,
    },
    iconContainer: {
        width: 160,
        height: 160,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    outerCircle: {
        width: 150,
        height: 150,
        borderRadius: 75,
        borderWidth: 2,
        borderColor: '#E0EEFF',
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
    },
    innerIcon: {
        position: 'absolute',
        width: 80,
        height: 80,
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 10,
        shadowColor: '#86ACE3',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 15,
    },
    syncTitle: {
        fontSize: 24,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 8,
    },
    syncSubtitle: {
        fontSize: 14,
        color: '#64748B',
        fontWeight: '600',
        marginBottom: 40,
    },
    progressContainer: {
        width: '100%',
        alignItems: 'center',
    },
    progressBarWrapper: {
        width: '100%',
        height: 10,
        backgroundColor: '#E2E8F0',
        borderRadius: 5,
        marginBottom: 10,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#86ACE3',
        borderRadius: 5,
    },
    progressText: {
        fontSize: 12,
        fontWeight: '900',
        color: '#86ACE3',
    },
    stepsList: {
        marginTop: 40,
        flex: 1,
    },
    stepItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
        marginBottom: 20,
    },
    stepText: {
        fontSize: 14,
        color: '#94A3B8',
        fontWeight: '700',
    },
    activeStep: {
        color: '#1E293B',
    },
    completedStep: {
        color: '#64748B',
    },
    pendingDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: '#CBD5E1',
        marginLeft: 6,
    },
    spinning: {
        // Rotated by engine
    },
    bottomAction: {
        paddingVertical: 30,
    },
    launchBtn: {
        backgroundColor: '#86ACE3',
        height: 60,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
    },
    disabledBtn: {
        backgroundColor: '#CBD5E1',
        elevation: 0,
    },
    launchBtnText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 1,
    },
    footer: {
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

export default AICoreSyncScreen;
