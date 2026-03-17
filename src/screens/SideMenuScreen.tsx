import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, SafeAreaView, StatusBar, ScrollView } from 'react-native';
import { X, Calendar, UserPlus, Sliders, Settings } from 'lucide-react-native';

const SideMenuScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => navigation.goBack()}
            >
                <X color="#7FA6E8" size={32} />
            </TouchableOpacity>

            <View style={styles.profileSection}>
                <View style={styles.avatarBorder}>
                    <Image
                        source={{ uri: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200' }}
                        style={styles.avatar}
                    />
                </View>
                <View style={styles.profileInfo}>
                    <Text style={styles.userName}>Dr. Sarah</Text>
                    <Text style={styles.userStatus}>ASPIRANT • SYNCED</Text>
                </View>
            </View>

            <ScrollView style={styles.menuItems} showsVerticalScrollIndicator={false}>
                <TouchableOpacity
                    style={styles.menuCard}
                    onPress={() => navigation.navigate('Schedule')}
                >
                    <View style={styles.iconBox}>
                        <Calendar color="#7FA6E8" size={28} />
                    </View>
                    <Text style={styles.menuText}>Schedule</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.menuCard}
                    onPress={() => navigation.navigate('ExpertGuidance')}
                >
                    <View style={styles.iconBox}>
                        <UserPlus color="#7FA6E8" size={28} />
                    </View>
                    <Text style={styles.menuText}>Expert Advice</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.menuCard}
                    onPress={() => navigation.navigate('Profile')}
                >
                    <View style={styles.iconBox}>
                        <Settings color="#7FA6E8" size={28} />
                    </View>
                    <Text style={styles.menuText}>Student Profile</Text>
                </TouchableOpacity>
            </ScrollView>

            <View style={styles.footer}>
                <Text style={styles.footerBrand}>SYNAPSE MEDPOINT V2.4.0</Text>
                <Text style={styles.footerHardware}>HARDWARE ID: S24U-9421-MED</Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#F5F9FF',
    },
    closeBtn: {
        alignSelf: 'flex-end',
        marginTop: 20,
        marginRight: 24,
        padding: 10,
    },
    profileSection: {
        paddingHorizontal: 24,
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 20,
        marginBottom: 60,
    },
    avatarBorder: {
        width: 90,
        height: 90,
        borderRadius: 45,
        borderWidth: 2,
        borderColor: '#7FA6E8',
        padding: 2,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
    },
    profileInfo: {
        marginLeft: 20,
    },
    userName: {
        fontSize: 28,
        fontWeight: '800',
        color: '#1E293B',
    },
    userStatus: {
        fontSize: 12,
        fontWeight: '800',
        color: '#64748B',
        letterSpacing: 1,
        marginTop: 2,
    },
    menuItems: {
        paddingHorizontal: 24,
    },
    menuCard: {
        backgroundColor: '#FFFFFF',
        height: 90,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 24,
        marginBottom: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.03,
        shadowRadius: 10,
    },
    iconBox: {
        width: 50,
        height: 50,
        borderRadius: 15,
        backgroundColor: '#F8FAFF',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 20,
    },
    menuText: {
        fontSize: 22,
        fontWeight: '800',
        color: '#1E293B',
    },
    footer: {
        paddingBottom: 40,
        alignItems: 'center',
    },
    footerBrand: {
        fontSize: 11,
        fontWeight: '900',
        color: '#CBD5E1',
        letterSpacing: 1.5,
    },
    footerHardware: {
        fontSize: 9,
        fontWeight: '800',
        color: '#E2E8F0',
        letterSpacing: 1,
        marginTop: 6,
    },
});

export default SideMenuScreen;
