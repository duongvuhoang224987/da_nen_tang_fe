import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    Image,
    FlatList,
    StatusBar,
    TextInput,
    Modal,
    Alert,
} from 'react-native';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

// Mock data for group members
const MOCK_MEMBERS = [
    {
        id: '1',
        name: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
        role: 'Admin',
        isOnline: true,
    },
    {
        id: '2',
        name: 'Michael Chen',
        email: 'michael.c@email.com',
        avatar: 'https://randomuser.me/api/portraits/men/32.jpg',
        role: 'Member',
        isOnline: true,
    },
    {
        id: '3',
        name: 'David Wilson',
        email: 'david.w@email.com',
        avatar: 'https://randomuser.me/api/portraits/men/45.jpg',
        role: 'Member',
        isOnline: false,
    },
    {
        id: '4',
        name: 'Emma Thompson',
        email: 'emma.t@email.com',
        avatar: 'https://randomuser.me/api/portraits/women/68.jpg',
        role: 'Member',
        isOnline: false,
    },
];

const GroupMembersScreen = ({ navigation, route }) => {
    const insets = useSafeAreaInsets();
    const groupName = route?.params?.groupName || 'Johnson Family';
    const [searchQuery, setSearchQuery] = useState('');

    const filteredMembers = MOCK_MEMBERS.filter(member =>
        member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        member.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleInviteMember = () => {
        navigation.navigate('AddMember', { groupName, groupId: route?.params?.groupId });
    };

    const handleMemberPress = (member) => {
        // TODO: Navigate to member profile or show options
        console.log('Member pressed:', member.name);
    };

    const handleMemberOptions = (member) => {
        if (member.role === 'Admin') {
            Alert.alert('Thông báo', 'Không thể xóa Admin khỏi nhóm.');
            return;
        }
        Alert.alert(
            'Tùy chọn thành viên',
            `Bạn muốn làm gì với ${member.name}?`,
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xem hồ sơ',
                    onPress: () => console.log('View profile:', member.name),
                },
                {
                    text: 'Xóa khỏi nhóm',
                    style: 'destructive',
                    onPress: () => handleRemoveMember(member),
                },
            ]
        );
    };

    const handleRemoveMember = (member) => {
        Alert.alert(
            'Xác nhận xóa',
            `Bạn có chắc chắn muốn xóa ${member.name} khỏi nhóm?`,
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xóa',
                    style: 'destructive',
                    onPress: () => {
                        // TODO: Implement API call to remove member
                        Alert.alert('Thành công', `${member.name} đã được xóa khỏi nhóm.`);
                    },
                },
            ]
        );
    };

    const getRoleBadgeStyle = (role) => {
        if (role === 'Admin') {
            return { backgroundColor: COLORS.primary };
        }
        return { backgroundColor: COLORS.lightGray };
    };

    const getRoleTextStyle = (role) => {
        if (role === 'Admin') {
            return { color: COLORS.white };
        }
        return { color: COLORS.darkGray };
    };

    const renderMemberItem = ({ item }) => (
        <TouchableOpacity
            style={styles.memberCard}
            onPress={() => handleMemberPress(item)}
            activeOpacity={0.7}
        >
            <View style={styles.memberInfo}>
                <View style={styles.avatarContainer}>
                    <Image
                        source={{ uri: item.avatar }}
                        style={styles.memberAvatar}
                    />
                    {item.isOnline && <View style={styles.onlineIndicator} />}
                </View>
                <View style={styles.memberDetails}>
                    <View style={styles.nameRow}>
                        <Text style={styles.memberName}>{item.name}</Text>
                        <View style={[styles.roleBadge, getRoleBadgeStyle(item.role)]}>
                            <Text style={[styles.roleText, getRoleTextStyle(item.role)]}>
                                {item.role}
                            </Text>
                        </View>
                    </View>
                    <Text style={styles.memberEmail}>{item.email}</Text>
                </View>
            </View>
            <TouchableOpacity
                style={styles.moreButton}
                onPress={() => handleMemberOptions(item)}
            >
                <MaterialCommunityIcons name="dots-vertical" size={20} color={COLORS.darkGray} />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    const renderHeader = () => (
        <View style={styles.listHeader}>
            <View style={styles.statsContainer}>
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>{MOCK_MEMBERS.length}</Text>
                    <Text style={styles.statLabel}>Total Members</Text>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statItem}>
                    <Text style={styles.statNumber}>
                        {MOCK_MEMBERS.filter(m => m.isOnline).length}
                    </Text>
                    <Text style={styles.statLabel}>Online Now</Text>
                </View>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={COLORS.darkGray} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Search members..."
                    placeholderTextColor={COLORS.darkGray}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                {searchQuery.length > 0 && (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                        <Ionicons name="close-circle" size={20} color={COLORS.darkGray} />
                    </TouchableOpacity>
                )}
            </View>

            <Text style={styles.sectionTitle}>Members</Text>
        </View>
    );

    const renderEmptyList = () => (
        <View style={styles.emptyContainer}>
            <Ionicons name="people-outline" size={64} color={COLORS.lightGray} />
            <Text style={styles.emptyText}>No members found</Text>
            <Text style={styles.emptySubtext}>Try adjusting your search</Text>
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
                <View style={styles.headerCenter}>
                    <Text style={styles.headerTitle}>{groupName}</Text>
                    <Text style={styles.headerSubtitle}>Group Members</Text>
                </View>
                <TouchableOpacity
                    style={styles.inviteButton}
                    onPress={handleInviteMember}
                >
                    <Ionicons name="person-add" size={22} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            {/* Members List */}
            <FlatList
                data={filteredMembers}
                keyExtractor={(item) => item.id}
                renderItem={renderMemberItem}
                ListHeaderComponent={renderHeader}
                ListEmptyComponent={renderEmptyList}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
            />

            {/* Floating Invite Button */}
            <TouchableOpacity
                style={[styles.floatingButton, { bottom: insets.bottom + SPACING.l }]}
                onPress={handleInviteMember}
            >
                <Ionicons name="add" size={28} color={COLORS.white} />
                <Text style={styles.floatingButtonText}>Invite</Text>
            </TouchableOpacity>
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
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray,
    },
    backButton: {
        padding: SPACING.xs,
    },
    headerCenter: {
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.black,
    },
    headerSubtitle: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginTop: 2,
    },
    inviteButton: {
        padding: SPACING.xs,
    },
    listContent: {
        paddingBottom: 100,
    },
    listHeader: {
        padding: SPACING.m,
    },
    // Stats
    statsContainer: {
        flexDirection: 'row',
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
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statDivider: {
        width: 1,
        backgroundColor: COLORS.lightGray,
        marginVertical: SPACING.xs,
    },
    statNumber: {
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    statLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginTop: SPACING.xs,
    },
    // Search
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        marginBottom: SPACING.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        marginLeft: SPACING.s,
        paddingVertical: SPACING.xs,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.s,
    },
    // Member Card
    memberCard: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.white,
        marginHorizontal: SPACING.m,
        marginBottom: SPACING.s,
        padding: SPACING.m,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    memberInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    avatarContainer: {
        position: 'relative',
    },
    memberAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 2,
        borderColor: COLORS.primary,
    },
    onlineIndicator: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 14,
        height: 14,
        borderRadius: 7,
        backgroundColor: '#4CAF50',
        borderWidth: 2,
        borderColor: COLORS.white,
    },
    memberDetails: {
        flex: 1,
        marginLeft: SPACING.m,
    },
    nameRow: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: SPACING.s,
    },
    memberName: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
    },
    roleBadge: {
        paddingHorizontal: SPACING.s,
        paddingVertical: 2,
        borderRadius: 10,
    },
    roleText: {
        fontSize: 10,
        fontWeight: '600',
    },
    memberEmail: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginTop: 4,
    },
    moreButton: {
        padding: SPACING.xs,
    },
    // Empty State
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.xl * 2,
    },
    emptyText: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.darkGray,
        marginTop: SPACING.m,
    },
    emptySubtext: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
        marginTop: SPACING.xs,
    },
    // Floating Button
    floatingButton: {
        position: 'absolute',
        right: SPACING.m,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.l,
        borderRadius: 30,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    floatingButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.white,
        marginLeft: SPACING.s,
    },
});

export default GroupMembersScreen;
