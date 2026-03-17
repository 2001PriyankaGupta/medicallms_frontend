import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Animated } from 'react-native';
import { StatusBar } from 'react-native';
import { Brain } from 'lucide-react-native';

interface SplashScreenProps {
    navigation: any;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ navigation }) => {
    const progress = React.useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.timing(progress, {
            toValue: 1,
            duration: 500,
            useNativeDriver: false,
        }).start(() => {
            navigation.replace('Login');
        });
    }, [navigation, progress]);

    const progressWidth = progress.interpolate({
        inputRange: [0, 1],
        outputRange: ['0%', '100%'],
    });

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor="#7FA6E8" />

            <View style={styles.logoContainer}>
                <View style={styles.outerRing}>
                    <View style={styles.innerCircle}>
                        <Brain color="#4ED8B6" size={40} strokeWidth={1.5} />
                    </View>
                </View>
            </View>

            <Text style={styles.title}>SYNAPSE</Text>

            <View style={styles.progressContainer}>
                <Animated.View style={[styles.progressBar, { width: progressWidth }]} />
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#7FA6E8', // Updated light blue
        alignItems: 'center',
        justifyContent: 'center',
    },
    logoContainer: {
        marginBottom: 40,
    },
    outerRing: {
        width: 160,
        height: 160,
        borderRadius: 80,
        borderWidth: 10,
        borderColor: '#1E232C',
        borderStyle: 'dashed',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 10,
    },
    innerCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        borderWidth: 2,
        borderColor: '#4ED8B6',
        alignItems: 'center',
        justifyContent: 'center',
    },
    title: {
        fontSize: 42,
        fontWeight: '900',
        color: '#FFFFFF',
        letterSpacing: 10,
        fontStyle: 'italic',
    },
    progressContainer: {
        position: 'absolute',
        bottom: 80,
        width: 120,
        height: 4,
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        borderRadius: 2,
        overflow: 'hidden',
    },
    progressBar: {
        height: '100%',
        backgroundColor: '#FFFFFF',
    },
});

export default SplashScreen;
