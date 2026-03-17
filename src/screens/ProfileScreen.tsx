import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Dimensions, Image, Modal, TextInput, Pressable } from 'react-native';
import { ChevronLeft, Camera, Mail, Phone, ShieldCheck, ChevronRight, GraduationCap, Calendar, BookOpen, School, Crown, Diamond, Timer, Bell, Zap, User, Medal, HelpCircle, FileText, LogOut, Power, Home as HomeIcon, Antenna, CheckSquare, Bot, BarChart3, CheckCircle2, X } from 'lucide-react-native';

import { launchImageLibrary } from 'react-native-image-picker';

const { width } = Dimensions.get('window');

const ProfileScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [modalVisible, setModalVisible] = useState(false);
    const [logoutModalVisible, setLogoutModalVisible] = useState(false);
    const [logoutEverywhereModalVisible, setLogoutEverywhereModalVisible] = useState(false);
    const [editType, setEditType] = useState('');
    const [inputValue, setInputValue] = useState('');
    const [name, setName] = useState('Dr. Sarah Johnson');
    const [avatar, setAvatar] = useState('https://images.unsplash.com/photo-1594824476967-48c8b964273f?q=80&w=200');

    const pickImage = () => {
        launchImageLibrary({ mediaType: 'photo', quality: 1 }, (response) => {
            if (response.didCancel) return;
            if (response.errorCode) return;
            if (response.assets && response.assets[0].uri) {
                setAvatar(response.assets[0].uri);
            }
        });
    };

    const openEditModal = (type: string, currentVal: string) => {
        setEditType(type);
        setInputValue(currentVal);
        setModalVisible(true);
    };

    const handleUpdate = () => {
        if (editType === 'Name & Image') {
            setName(inputValue);
        }
        setModalVisible(false);
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="dark-content" backgroundColor="#F5F9FF" />

            {/* Sticky Top Header */}
            <View style={styles.topHeader}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
                    <ChevronLeft color="#1E293B" size={28} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>STUDENT PROFILE</Text>
                <View style={{ width: 44 }} />
            </View>

            <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
                <View style={styles.titleSection}>
                    <Text style={styles.myText}>My</Text>
                    <Text style={styles.profileText}>Profile</Text>
                </View>

                {/* Avatar Section */}
                <View style={styles.profileCard}>
                    <TouchableOpacity
                        style={styles.avatarContainer}
                        onPress={() => openEditModal('Name & Image', name)}
                    >
                        <View style={styles.avatarBorder}>
                            <Image
                                source={{ uri: avatar }}
                                style={styles.avatar}
                            />
                        </View>
                        <View style={styles.cameraBtn}>
                            <Camera color="#FFFFFF" size={16} />
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={styles.userNameRow}
                        onPress={() => openEditModal('Name & Image', name)}
                    >
                        <Text style={styles.userName}>{name}</Text>
                        <CheckCircle2 color="#7FA6E8" size={18} fill="#7FA6E8" strokeWidth={0} />
                    </TouchableOpacity>
                    <Text style={styles.userIdText}>ID: MED-9421-S24U</Text>

                    <View style={styles.statsRow}>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>78%</Text>
                            <Text style={styles.statLabel}>ACCURACY</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>#1242</Text>
                            <Text style={styles.statLabel}>GLOBAL RANK</Text>
                        </View>
                        <View style={styles.statItem}>
                            <Text style={styles.statValue}>12d</Text>
                            <Text style={styles.statLabel}>STREAK</Text>
                        </View>
                    </View>
                </View>

                {/* Account Information */}
                <Text style={styles.sectionLabel}>ACCOUNT INFORMATION</Text>
                <View style={styles.listCard}>
                    <TouchableOpacity style={styles.listItem} onPress={() => openEditModal('Email', 'SARAH.J@MEDUNIV.EDU')}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <Mail color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Verified Email</Text>
                            <Text style={styles.itemSub}>SARAH.J@MEDUNIV.EDU</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.listItem} onPress={() => openEditModal('Mobile Number', '+91 98765 43210')}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <Phone color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Mobile Number</Text>
                            <Text style={styles.itemSub}>+91 98765 43210</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.listItem, styles.noBorder]}
                        onPress={() => openEditModal('Security', 'GALAXY S24 ULTRA')}
                    >
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <ShieldCheck color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Security & Device</Text>
                            <Text style={styles.itemSub}>GALAXY S24 ULTRA • LAST LOGIN 2H AGO</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>
                </View>

                {/* Academic Profile */}
                <Text style={styles.sectionLabel}>ACADEMIC PROFILE</Text>
                <View style={styles.listCard}>
                    <TouchableOpacity style={styles.listItem}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <GraduationCap color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Target Exam</Text>
                            <Text style={styles.itemSub}>NEET PG</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.listItem}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <Calendar color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Attempt Year</Text>
                            <Text style={styles.itemSub}>2025</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.listItem}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <User color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Academic Level</Text>
                            <Text style={styles.itemSub}>INTERN</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.listItem, styles.noBorder]}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <School color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>College</Text>
                            <Text style={styles.itemSub}>AIMS MEDICAL COLLEGE</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>
                </View>

                {/* Preferences */}
                <Text style={styles.sectionLabel}>PREFERENCES</Text>
                <View style={styles.listCard}>
                    <TouchableOpacity style={styles.listItem}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <Timer color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Daily Study Goal</Text>
                            <Text style={styles.itemSub}>4 HOURS</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.listItem} onPress={() => navigation.navigate('NotificationSettings')}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <Bell color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Push Notifications</Text>
                            <Text style={styles.itemSub}>ENABLED</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.listItem, styles.noBorder]}>
                        <View style={[styles.iconBox, { backgroundColor: '#F0F7FF' }]}>
                            <Zap color="#1E293B" size={22} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Difficulty Focus</Text>
                            <Text style={styles.itemSub}>MEDIUM</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>
                </View>

                {/* Expert & Awards */}
                <Text style={styles.sectionLabel}>EXPERT & AWARDS</Text>
                <View style={styles.awardsRow}>
                    <View style={styles.awardCard}>
                        <View style={[styles.awardIconBox, { backgroundColor: '#F0F4FF' }]}>
                            <User color="#7FA6E8" size={20} />
                        </View>
                        <Text style={styles.awardLabel}>NEXT APPOINTMENT</Text>
                        <Text style={styles.awardValue}>Dr. Anand Sharma • Oct 25</Text>
                    </View>
                    <View style={styles.awardCard}>
                        <View style={[styles.awardIconBox, { backgroundColor: '#FFF9EB' }]}>
                            <Medal color="#F59E0B" size={20} />
                        </View>
                        <Text style={styles.awardLabel}>SCHOLARSHIP STATUS</Text>
                        <Text style={styles.awardValue}>Top 3 Ranker (Sep)</Text>
                    </View>
                </View>

                {/* Support */}
                <Text style={styles.sectionLabel}>SUPPORT</Text>
                <View style={styles.listCard}>
                    <TouchableOpacity style={styles.listItem} onPress={() => navigation.navigate('HelpSupport')}>
                        <View style={[styles.iconBox, { backgroundColor: '#F8FAFF' }]}>
                            <HelpCircle color="#1E293B" size={20} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Help & Support</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.listItem, styles.noBorder]} onPress={() => navigation.navigate('TermsPrivacy')}>
                        <View style={[styles.iconBox, { backgroundColor: '#F8FAFF' }]}>
                            <FileText color="#1E293B" size={20} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={styles.itemTitle}>Terms & Privacy</Text>
                        </View>
                        <ChevronRight color="#CBD5E1" size={18} />
                    </TouchableOpacity>
                </View>

                {/* Account Actions */}
                <Text style={styles.sectionLabel}>ACCOUNT ACTIONS</Text>
                <View style={styles.listCard}>
                    <TouchableOpacity
                        style={styles.listItem}
                        onPress={() => setLogoutModalVisible(true)}
                    >
                        <View style={[styles.iconBox, { backgroundColor: '#FFF5F5' }]}>
                            <LogOut color="#EF4444" size={20} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={[styles.itemTitle, { color: '#EF4444' }]}>Logout from this device</Text>
                        </View>
                    </TouchableOpacity>

                    <TouchableOpacity
                        style={[styles.listItem, styles.noBorder]}
                        onPress={() => setLogoutEverywhereModalVisible(true)}
                    >
                        <View style={[styles.iconBox, { backgroundColor: '#FFF5F5' }]}>
                            <Power color="#EF4444" size={20} />
                        </View>
                        <View style={styles.itemContent}>
                            <Text style={[styles.itemTitle, { color: '#EF4444' }]}>Logout from all devices</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Edit Modal (Popup) */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <Pressable style={styles.modalPressArea} onPress={() => setModalVisible(false)} />
                    <View style={styles.modalContent}>
                        <View style={styles.modalHandle} />
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>Edit {editType}</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)} style={styles.modalCloseBtn}>
                                <X color="#1E293B" size={20} />
                            </TouchableOpacity>
                        </View>

                        <Text style={styles.modalSubtitle}>Please update your {editType.toLowerCase()} Details.</Text>

                        {editType === 'Name & Image' && (
                            <View style={styles.modalAvatarEdit}>
                                <Image source={{ uri: avatar }} style={styles.modalAvatar} />
                                <TouchableOpacity style={styles.changePicBtn} onPress={pickImage}>
                                    <Camera color="#FFFFFF" size={14} />
                                    <Text style={styles.changePicText}>CHANGE IMAGE</Text>
                                </TouchableOpacity>
                            </View>
                        )}

                        <View style={styles.inputWrapper}>
                            <TextInput
                                style={styles.modalInput}
                                placeholder={editType === 'Name & Image' ? "Update Name" : `Update ${editType.toLowerCase()}`}
                                placeholderTextColor="#94A3B8"
                                value={inputValue}
                                onChangeText={setInputValue}
                            />
                        </View>

                        <TouchableOpacity style={styles.updateBtn} onPress={handleUpdate}>
                            <Text style={styles.updateBtnText}>UPDATE {editType.toUpperCase()}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Logout Confirmation Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={logoutModalVisible}
                onRequestClose={() => setLogoutModalVisible(false)}
            >
                <View style={styles.logoutModalOverlay}>
                    <View style={styles.logoutModalContent}>
                        <View style={styles.logoutIconCircle}>
                            <LogOut color="#475569" size={32} />
                        </View>

                        <Text style={styles.logoutTitle}>Logout?</Text>
                        <Text style={styles.logoutSubtitle}>
                            You will be logged out from this device only. Your study progress is safe.
                        </Text>

                        <TouchableOpacity
                            style={styles.confirmBtn}
                            onPress={() => {
                                setLogoutModalVisible(false);
                                navigation.replace('Login');
                            }}
                        >
                            <Text style={styles.confirmBtnText}>CONFIRM LOGOUT</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.cancelBtn}
                            onPress={() => setLogoutModalVisible(false)}
                        >
                            <Text style={styles.cancelBtnText}>CANCEL</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

            {/* Logout Everywhere Modal */}
            <Modal
                animationType="fade"
                transparent={true}
                visible={logoutEverywhereModalVisible}
                onRequestClose={() => setLogoutEverywhereModalVisible(false)}
            >
                <View style={styles.logoutModalOverlay}>
                    <View style={styles.logoutModalContent}>
                        <View style={[styles.logoutIconCircle, { backgroundColor: '#FFEEF0' }]}>
                            <Power color="#EF4444" size={32} />
                        </View>

                        <Text style={styles.logoutTitle}>Logout Everywhere?</Text>
                        <Text style={styles.logoutSubtitle}>
                            This will end all active sessions across your phone, tablet, and web. You will need to re-verify your device.
                        </Text>

                        <TouchableOpacity
                            style={[styles.confirmBtn, { backgroundColor: '#EF4444', shadowColor: '#EF4444' }]}
                            onPress={() => {
                                setLogoutEverywhereModalVisible(false);
                                navigation.replace('Login');
                            }}
                        >
                            <Text style={styles.confirmBtnText}>LOGOUT EVERYWHERE</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.cancelBtn}
                            onPress={() => setLogoutEverywhereModalVisible(false)}
                        >
                            <Text style={styles.cancelBtnText}>CANCEL</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>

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
        fontSize: 12,
        fontWeight: '800',
        color: '#7FA6E8',
        letterSpacing: 2,
    },
    container: {
        flex: 1,
        paddingHorizontal: 20,
    },
    titleSection: {
        marginTop: 10,
        marginBottom: 25,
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
    profileCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 25,
        alignItems: 'center',
        marginBottom: 35,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.05,
        shadowRadius: 20,
    },
    avatarContainer: {
        marginBottom: 20,
        position: 'relative',
    },
    avatarBorder: {
        width: 130,
        height: 130,
        borderRadius: 65,
        borderWidth: 3,
        borderColor: '#7FA6E8',
        padding: 4,
        alignItems: 'center',
        justifyContent: 'center',
    },
    avatar: {
        width: 115,
        height: 115,
        borderRadius: 57,
    },
    cameraBtn: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: '#7FA6E8',
        width: 36,
        height: 36,
        borderRadius: 18,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 3,
        borderColor: '#FFFFFF',
    },
    userNameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    userName: {
        fontSize: 24,
        fontWeight: '800',
        color: '#1E293B',
        marginRight: 8,
    },
    userIdText: {
        fontSize: 11,
        fontWeight: '800',
        color: '#94A3B8',
        letterSpacing: 1,
        marginBottom: 30,
    },
    statsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: '100%',
    },
    statItem: {
        flex: 1,
        backgroundColor: '#F8FAFF',
        marginHorizontal: 5,
        paddingVertical: 15,
        borderRadius: 20,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 18,
        fontWeight: '900',
        color: '#1E293B',
    },
    statLabel: {
        fontSize: 8,
        fontWeight: '800',
        color: '#94A3B8',
        marginTop: 4,
    },
    sectionLabel: {
        fontSize: 11,
        fontWeight: '800',
        color: '#1E293B',
        letterSpacing: 1.5,
        marginBottom: 15,
        marginLeft: 10,
        opacity: 0.8,
    },
    listCard: {
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        paddingHorizontal: 20,
        marginBottom: 30,
        elevation: 2,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderBottomColor: '#F8FAFF',
    },
    noBorder: {
        borderBottomWidth: 0,
    },
    iconBox: {
        width: 44,
        height: 44,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
    },
    itemContent: {
        flex: 1,
    },
    itemTitle: {
        fontSize: 15,
        fontWeight: '700',
        color: '#1E293B',
    },
    itemSub: {
        fontSize: 10,
        fontWeight: '800',
        color: '#94A3B8',
        marginTop: 2,
    },
    awardsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 5,
        marginBottom: 35,
    },
    awardCard: {
        width: '48%',
        backgroundColor: '#FFFFFF',
        borderRadius: 30,
        padding: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
    awardIconBox: {
        width: 40,
        height: 40,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 15,
    },
    awardLabel: {
        fontSize: 8,
        fontWeight: '900',
        color: '#7FA6E8',
        letterSpacing: 0.5,
        marginBottom: 6,
    },
    awardValue: {
        fontSize: 12,
        fontWeight: '800',
        color: '#1E293B',
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(30, 41, 59, 0.7)',
        justifyContent: 'flex-end',
    },
    modalPressArea: {
        flex: 1,
    },
    modalContent: {
        backgroundColor: '#F5F9FF',
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        padding: 35,
        paddingTop: 15,
    },
    modalHandle: {
        width: 50,
        height: 5,
        backgroundColor: '#E2E8F0',
        borderRadius: 3,
        alignSelf: 'center',
        marginBottom: 25,
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    modalTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#1E293B',
    },
    modalCloseBtn: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: '#FFFFFF',
        alignItems: 'center',
        justifyContent: 'center',
    },
    modalSubtitle: {
        fontSize: 14,
        color: '#64748B',
        fontWeight: '600',
        marginBottom: 25,
    },
    modalAvatarEdit: {
        alignItems: 'center',
        marginBottom: 30,
    },
    modalAvatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        marginBottom: 15,
        borderWidth: 3,
        borderColor: '#7FA6E8',
    },
    changePicBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#7FA6E8',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 12,
        gap: 8,
    },
    changePicText: {
        color: '#FFFFFF',
        fontSize: 10,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    inputWrapper: {
        backgroundColor: '#FFFFFF',
        borderRadius: 20,
        paddingHorizontal: 20,
        height: 70,
        justifyContent: 'center',
        marginBottom: 30,
        elevation: 1,
    },
    modalInput: {
        fontSize: 16,
        fontWeight: '700',
        color: '#1E293B',
    },
    updateBtn: {
        backgroundColor: '#86ACE3',
        height: 65,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
    },
    updateBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1.5,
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
    logoutModalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.6)',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
    },
    logoutModalContent: {
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 40,
        padding: 35,
        alignItems: 'center',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.2,
        shadowRadius: 20,
    },
    logoutIconCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: '#F1F5F9',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 30,
    },
    logoutTitle: {
        fontSize: 32,
        fontWeight: '900',
        color: '#1E293B',
        marginBottom: 15,
        textAlign: 'center',
    },
    logoutSubtitle: {
        fontSize: 16,
        color: '#64748B',
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: 40,
        fontWeight: '500',
        paddingHorizontal: 10,
    },
    confirmBtn: {
        backgroundColor: '#7FA6E8',
        width: '100%',
        height: 75,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 12,
        elevation: 4,
        shadowColor: '#7FA6E8',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    confirmBtnText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    cancelBtn: {
        width: '100%',
        height: 75,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F8FAFF',
    },
    cancelBtnText: {
        color: '#64748B',
        fontSize: 14,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
});

export default ProfileScreen;
