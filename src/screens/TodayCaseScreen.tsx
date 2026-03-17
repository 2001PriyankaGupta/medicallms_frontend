import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, TouchableOpacity, Image, Dimensions, TextInput, ScrollView } from 'react-native';
import { X, Share2, Bookmark, Send, ChevronLeft } from 'lucide-react-native';

const { width, height } = Dimensions.get('window');

const TodayCaseScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
    const [note, setNote] = useState('');

    return (
        <SafeAreaView style={styles.safeArea}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

            {/* Full Screen Image Background */}
            <Image
                source={{ uri: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1000' }}
                style={styles.backgroundImage}
            />

            {/* Dark Overlay for Readability */}
            <View style={styles.overlay} />

            {/* Top Bar Navigation */}
            <View style={styles.topBar}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.iconCircle}>
                    <X color="#FFFFFF" size={24} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconCircle}>
                    <Share2 color="#FFFFFF" size={24} />
                </TouchableOpacity>
            </View>

            {/* Main Content (Push upwards from bottom) */}
            <ScrollView contentContainerStyle={styles.bottomContent}>
                <View style={styles.caseBadge}>
                    <Text style={styles.caseBadgeText}>RADIOLOGY • HIGH YIELD</Text>
                </View>

                <Text style={styles.caseTitle}>Axial CT Brain: Hyperdense MCA Sign</Text>

                <Text style={styles.caseDetails}>
                    72yo male presents with sudden left-sided hemiplegia. Note the spontaneous high density in the right middle cerebral artery territory, indicative of acute thromboembolic occlusion.
                </Text>

                <View style={styles.divider} />

                {/* Note Taking Section */}
                <View style={styles.notesContainer}>
                    <TextInput
                        style={styles.noteInput}
                        placeholder="Add your notes here..."
                        placeholderTextColor="rgba(255, 255, 255, 0.5)"
                        multiline
                        value={note}
                        onChangeText={setNote}
                    />
                </View>

                {/* Action Buttons Row */}
                <View style={styles.actionsRow}>
                    <TouchableOpacity style={styles.addNoteBtn}>
                        <Text style={styles.addNoteBtnText}>ADD TO NOTES</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.bookmarkBtn}>
                        <Bookmark color="#FFFFFF" size={24} fill="none" />
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#000',
    },
    backgroundImage: {
        position: 'absolute',
        width: width,
        height: height,
        resizeMode: 'cover',
    },
    overlay: {
        position: 'absolute',
        width: width,
        height: height,
        backgroundColor: 'rgba(0,0,0,0.4)',
    },
    topBar: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingTop: 50,
    },
    iconCircle: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255,255,255,0.15)',
        alignItems: 'center',
        justifyContent: 'center',
    },
    bottomContent: {
        flex: 1,
        justifyContent: 'flex-end',
        paddingHorizontal: 25,
        paddingBottom: 40,
    },
    caseBadge: {
        backgroundColor: '#86ACE3',
        paddingHorizontal: 15,
        paddingVertical: 8,
        borderRadius: 12,
        alignSelf: 'flex-start',
        marginBottom: 20,
    },
    caseBadgeText: {
        color: '#FFFFFF',
        fontSize: 12,
        fontWeight: '900',
        letterSpacing: 0.5,
    },
    caseTitle: {
        color: '#FFFFFF',
        fontSize: 42,
        fontWeight: '900',
        lineHeight: 48,
        marginBottom: 20,
    },
    caseDetails: {
        color: 'rgba(255,255,255,0.85)',
        fontSize: 16,
        fontWeight: '500',
        lineHeight: 24,
        marginBottom: 30,
    },
    divider: {
        height: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginBottom: 25,
    },
    notesContainer: {
        backgroundColor: 'rgba(255,255,255,0.05)',
        borderRadius: 15,
        padding: 15,
        marginBottom: 25,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    noteInput: {
        color: '#FFFFFF',
        fontSize: 14,
        minHeight: 40,
        textAlignVertical: 'top',
    },
    actionsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    addNoteBtn: {
        flex: 1,
        backgroundColor: '#86ACE3',
        height: 65,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 5,
    },
    addNoteBtnText: {
        color: '#FFFFFF',
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1.5,
    },
    bookmarkBtn: {
        width: 65,
        height: 65,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.1)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
});

export default TodayCaseScreen;
