import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    ScrollView,
    StatusBar,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

// Mock data for groups
const MOCK_GROUPS = [
    {
        id: '1',
        name: 'Johnson Family',
        role: 'Admin',
        memberCount: 4,
        members: [
            { id: '1', avatar: 'https://randomuser.me/api/portraits/women/44.jpg' },
            { id: '2', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
            { id: '3', avatar: 'https://randomuser.me/api/portraits/men/45.jpg' },
            { id: '4', avatar: 'https://randomuser.me/api/portraits/women/68.jpg' },
        ],
    },
];

const MyGroupsScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    const handleAddGroup = () => {
        // TODO: Navigate to create group screen
        console.log('Add new group');
    };

    const handleViewLists = (group) => {
        navigation.navigate('GroupMembers', { groupName: group.name });
    };

    const handleAddMember = (group) => {
        // TODO: Navigate to add member screen
        console.log('Add member to', group.name);
    };

    const renderMemberAvatars = (members, maxDisplay = 3) => {
        const displayMembers = members.slice(0, maxDisplay);
        const remainingCount = members.length - maxDisplay;

        return (
            <View style={styles.avatarStack}>
                {displayMembers.map((member, index) => (
                    <Image
                        key={member.id}
                        source={{ uri: member.avatar }}
                        style={[
                            styles.memberAvatar,
                            { marginLeft: index > 0 ? -12 : 0, zIndex: displayMembers.length - index }
                        ]}
                    />
                ))}
                {remainingCount > 0 && (
                    <View style={[styles.memberAvatar, styles.remainingBadge, { marginLeft: -12 }]}>
                        <Text style={styles.remainingText}>+{remainingCount}</Text>
                    </View>
                )}
            </View>
        );
    };

    const renderCurrentGroupCard = (group) => (
        <View style={styles.currentGroupCard}>
            <View style={styles.currentGroupHeader}>
                <Text style={styles.currentGroupName}>{group.name}</Text>
                <View style={styles.adminBadge}>
                    <Text style={styles.adminBadgeText}>{group.role}</Text>
                </View>
            </View>
            {renderMemberAvatars(group.members, 2)}
        </View>
    );

    const renderGroupCard = (group) => (
        <View key={group.id} style={styles.groupCard}>
            <View style={styles.groupCardHeader}>
                <View style={styles.groupIconContainer}>
                    <Ionicons name="home" size={20} color={COLORS.white} />
                </View>
                <View style={styles.groupInfo}>
                    <Text style={styles.groupName}>{group.name}</Text>
                    <Text style={styles.memberCount}>{group.memberCount} members</Text>
                </View>
                <TouchableOpacity style={styles.moreButton}>
                    <MaterialCommunityIcons name="dots-vertical" size={20} color={COLORS.darkGray} />
                </TouchableOpacity>
            </View>

            {renderMemberAvatars(group.members, 3)}

            <View style={styles.groupActions}>
                <TouchableOpacity
                    style={styles.viewListsButton}
                    onPress={() => handleViewLists(group)}
                >
                    <Text style={styles.viewListsText}>View Lists</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.addMemberButton}
                    onPress={() => handleAddMember(group)}
                >
                    <Ionicons name="person-add-outline" size={20} color={COLORS.darkGray} />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + SPACING.s }]}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={() => navigation.goBack()}
                >
                    <Ionicons name="arrow-back" size={24} color={COLORS.black} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>My Groups</Text>
                <TouchableOpacity
                    style={styles.addButton}
                    onPress={handleAddGroup}
                >
                    <Ionicons name="add" size={28} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Current Group Card */}
                {MOCK_GROUPS.length > 0 && renderCurrentGroupCard(MOCK_GROUPS[0])}

                {/* Group Cards */}
                {MOCK_GROUPS.map(group => renderGroupCard(group))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.m,
        paddingBottom: SPACING.m,
        backgroundColor: COLORS.white,
    },
    backButton: {
        padding: SPACING.xs,
    },
    headerTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.black,
    },
    addButton: {
        padding: SPACING.xs,
    },
    content: {
        flex: 1,
    },
    scrollContent: {
        padding: SPACING.m,
        paddingBottom: SPACING.xl,
    },
    // Current Group Card
    currentGroupCard: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: SPACING.m,
        marginBottom: SPACING.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    currentGroupHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: SPACING.s,
    },
    currentGroupName: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
    },
    adminBadge: {
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.xs,
        borderRadius: 16,
    },
    adminBadgeText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.white,
        fontWeight: '600',
    },
    // Avatar Stack
    avatarStack: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACING.xs,
    },
    memberAvatar: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    remainingBadge: {
        backgroundColor: COLORS.lightGray,
        justifyContent: 'center',
        alignItems: 'center',
    },
    remainingText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        fontWeight: '600',
    },
    // Group Card
    groupCard: {
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: SPACING.m,
        marginBottom: SPACING.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    groupCardHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    groupIconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    groupInfo: {
        flex: 1,
        marginLeft: SPACING.m,
    },
    groupName: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
    },
    memberCount: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginTop: 2,
    },
    moreButton: {
        padding: SPACING.xs,
    },
    groupActions: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: SPACING.m,
        gap: SPACING.s,
    },
    viewListsButton: {
        flex: 1,
        paddingVertical: SPACING.s,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.primary,
        alignItems: 'center',
    },
    viewListsText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.primary,
        fontWeight: '500',
    },
    addMemberButton: {
        width: 44,
        height: 44,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default MyGroupsScreen;
