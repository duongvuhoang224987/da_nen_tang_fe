import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    FlatList,
    StatusBar,
    Alert,
    ActivityIndicator,
    Image,
    Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

// Mock data for contacts
const MOCK_CONTACTS = [
    {
        id: '1',
        name: 'Alice Nguyen',
        email: 'alice.n@email.com',
        phone: '+84 912 345 678',
        avatar: 'https://randomuser.me/api/portraits/women/1.jpg',
    },
    {
        id: '2',
        name: 'Bob Tran',
        email: 'bob.t@email.com',
        phone: '+84 923 456 789',
        avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
    },
    {
        id: '3',
        name: 'Charlie Le',
        email: 'charlie.l@email.com',
        phone: '+84 934 567 890',
        avatar: 'https://randomuser.me/api/portraits/men/2.jpg',
    },
    {
        id: '4',
        name: 'Diana Pham',
        email: 'diana.p@email.com',
        phone: '+84 945 678 901',
        avatar: 'https://randomuser.me/api/portraits/women/2.jpg',
    },
    {
        id: '5',
        name: 'Edward Vo',
        email: 'edward.v@email.com',
        phone: '+84 956 789 012',
        avatar: 'https://randomuser.me/api/portraits/men/3.jpg',
    },
];

const AddMemberScreen = ({ navigation, route }) => {
    const insets = useSafeAreaInsets();
    const groupName = route?.params?.groupName || 'Nhóm của tôi';
    const groupId = route?.params?.groupId;

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedMembers, setSelectedMembers] = useState([]);
    const [isInviting, setIsInviting] = useState(false);
    const [inviteMethod, setInviteMethod] = useState('search'); // 'search', 'email', 'phone', 'link'

    const filteredContacts = MOCK_CONTACTS.filter(contact =>
        contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        contact.phone.includes(searchQuery)
    );

    const toggleMember = (member) => {
        if (selectedMembers.find(m => m.id === member.id)) {
            setSelectedMembers(selectedMembers.filter(m => m.id !== member.id));
        } else {
            setSelectedMembers([...selectedMembers, member]);
        }
    };

    const handleInvite = async () => {
        if (selectedMembers.length === 0) {
            Alert.alert('Thông báo', 'Vui lòng chọn ít nhất một thành viên để mời.');
            return;
        }

        setIsInviting(true);
        // TODO: Implement API call to invite members
        setTimeout(() => {
            setIsInviting(false);
            Alert.alert(
                'Thành công',
                `Đã gửi lời mời đến ${selectedMembers.length} người!`,
                [
                    {
                        text: 'OK',
                        onPress: () => navigation.goBack(),
                    },
                ]
            );
        }, 1500);
    };

    const handleCopyLink = () => {
        // TODO: Implement copy invite link
        Alert.alert('Đã sao chép', 'Link mời tham gia đã được sao chép vào clipboard!');
    };

    const handleShareLink = () => {
        // TODO: Implement share functionality
        Alert.alert('Chia sẻ', 'Tính năng chia sẻ sẽ được triển khai sau.');
    };

    const renderInviteMethodTab = (method, icon, label) => (
        <TouchableOpacity
            style={[styles.methodTab, inviteMethod === method && styles.methodTabActive]}
            onPress={() => setInviteMethod(method)}
        >
            <Ionicons
                name={icon}
                size={20}
                color={inviteMethod === method ? COLORS.primary : COLORS.darkGray}
            />
            <Text style={[styles.methodTabLabel, inviteMethod === method && styles.methodTabLabelActive]}>
                {label}
            </Text>
        </TouchableOpacity>
    );

    const renderSelectedMember = ({ item }) => (
        <TouchableOpacity
            style={styles.selectedChip}
            onPress={() => toggleMember(item)}
        >
            <Image source={{ uri: item.avatar }} style={styles.selectedAvatar} />
            <Text style={styles.selectedName} numberOfLines={1}>
                {item.name.split(' ')[0]}
            </Text>
            <Ionicons name="close" size={16} color={COLORS.darkGray} />
        </TouchableOpacity>
    );

    const renderContactItem = ({ item }) => {
        const isSelected = selectedMembers.find(m => m.id === item.id);

        return (
            <TouchableOpacity
                style={[styles.contactItem, isSelected && styles.contactItemSelected]}
                onPress={() => toggleMember(item)}
            >
                <Image source={{ uri: item.avatar }} style={styles.contactAvatar} />
                <View style={styles.contactInfo}>
                    <Text style={styles.contactName}>{item.name}</Text>
                    <Text style={styles.contactEmail}>{item.email}</Text>
                </View>
                <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                    {isSelected && <Ionicons name="checkmark" size={16} color={COLORS.white} />}
                </View>
            </TouchableOpacity>
        );
    };

    const renderSearchContent = () => (
        <>
            {/* Selected Members */}
            {selectedMembers.length > 0 && (
                <View style={styles.selectedSection}>
                    <Text style={styles.selectedLabel}>
                        Đã chọn ({selectedMembers.length})
                    </Text>
                    <FlatList
                        data={selectedMembers}
                        keyExtractor={(item) => item.id}
                        renderItem={renderSelectedMember}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.selectedList}
                    />
                </View>
            )}

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <Ionicons name="search" size={20} color={COLORS.darkGray} />
                <TextInput
                    style={styles.searchInput}
                    placeholder="Tìm theo tên, email hoặc số điện thoại..."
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

            {/* Contacts List */}
            <Text style={styles.sectionTitle}>Danh bạ</Text>
            <FlatList
                data={filteredContacts}
                keyExtractor={(item) => item.id}
                renderItem={renderContactItem}
                contentContainerStyle={styles.contactsList}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="person-outline" size={48} color={COLORS.lightGray} />
                        <Text style={styles.emptyText}>Không tìm thấy liên hệ</Text>
                    </View>
                }
            />
        </>
    );

    const renderLinkContent = () => (
        <View style={styles.linkSection}>
            <View style={styles.linkCard}>
                <View style={styles.linkIconContainer}>
                    <Ionicons name="link" size={32} color={COLORS.primary} />
                </View>
                <Text style={styles.linkTitle}>Mời bằng link</Text>
                <Text style={styles.linkDescription}>
                    Chia sẻ link mời để mọi người có thể tham gia nhóm "{groupName}"
                </Text>
                <View style={styles.linkBox}>
                    <Text style={styles.linkText} numberOfLines={1}>
                        https://dichotien.vn/invite/abc123xyz
                    </Text>
                </View>
                <View style={styles.linkActions}>
                    <TouchableOpacity style={styles.linkButton} onPress={handleCopyLink}>
                        <Ionicons name="copy-outline" size={20} color={COLORS.white} />
                        <Text style={styles.linkButtonText}>Sao chép</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={[styles.linkButton, styles.linkButtonSecondary]} onPress={handleShareLink}>
                        <Ionicons name="share-social-outline" size={20} color={COLORS.primary} />
                        <Text style={[styles.linkButtonText, styles.linkButtonTextSecondary]}>Chia sẻ</Text>
                    </TouchableOpacity>
                </View>
            </View>

            {/* QR Code Section */}
            <View style={styles.qrCard}>
                <View style={styles.qrPlaceholder}>
                    <Ionicons name="qr-code" size={80} color={COLORS.darkGray} />
                </View>
                <Text style={styles.qrText}>Quét mã QR để tham gia nhóm</Text>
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
                <View style={styles.headerCenter}>
                    <Text style={styles.headerTitle}>Thêm thành viên</Text>
                    <Text style={styles.headerSubtitle}>{groupName}</Text>
                </View>
                <TouchableOpacity
                    style={[styles.inviteButton, selectedMembers.length === 0 && inviteMethod === 'search' && styles.inviteButtonDisabled]}
                    onPress={handleInvite}
                    disabled={isInviting || (selectedMembers.length === 0 && inviteMethod === 'search')}
                >
                    {isInviting ? (
                        <ActivityIndicator size="small" color={COLORS.primary} />
                    ) : (
                        <Text style={[
                            styles.inviteButtonText,
                            selectedMembers.length === 0 && inviteMethod === 'search' && styles.inviteButtonTextDisabled
                        ]}>
                            Mời
                        </Text>
                    )}
                </TouchableOpacity>
            </View>

            {/* Invite Method Tabs */}
            <View style={styles.methodTabs}>
                {renderInviteMethodTab('search', 'search', 'Tìm kiếm')}
                {renderInviteMethodTab('link', 'link', 'Link mời')}
            </View>

            {/* Content based on invite method */}
            <View style={styles.content}>
                {inviteMethod === 'search' && renderSearchContent()}
                {inviteMethod === 'link' && renderLinkContent()}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.white,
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
    inviteButtonDisabled: {
        opacity: 0.5,
    },
    inviteButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.primary,
    },
    inviteButtonTextDisabled: {
        color: COLORS.darkGray,
    },
    methodTabs: {
        flexDirection: 'row',
        backgroundColor: COLORS.background,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
    },
    methodTab: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.s,
        borderRadius: 8,
        marginHorizontal: SPACING.xs,
    },
    methodTabActive: {
        backgroundColor: COLORS.white,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    methodTabLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginLeft: SPACING.xs,
        fontWeight: '500',
    },
    methodTabLabelActive: {
        color: COLORS.primary,
    },
    content: {
        flex: 1,
    },
    selectedSection: {
        paddingTop: SPACING.m,
        paddingHorizontal: SPACING.m,
    },
    selectedLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginBottom: SPACING.s,
        fontWeight: '500',
    },
    selectedList: {
        paddingBottom: SPACING.s,
    },
    selectedChip: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: `${COLORS.primary}15`,
        borderRadius: 20,
        paddingHorizontal: SPACING.s,
        paddingVertical: SPACING.xs,
        marginRight: SPACING.s,
    },
    selectedAvatar: {
        width: 24,
        height: 24,
        borderRadius: 12,
        marginRight: SPACING.xs,
    },
    selectedName: {
        fontSize: FONT_SIZE.small,
        color: COLORS.black,
        marginRight: SPACING.xs,
        maxWidth: 80,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.background,
        borderRadius: 12,
        marginHorizontal: SPACING.m,
        marginTop: SPACING.m,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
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
        marginHorizontal: SPACING.m,
        marginTop: SPACING.l,
        marginBottom: SPACING.s,
    },
    contactsList: {
        paddingHorizontal: SPACING.m,
        paddingBottom: SPACING.xl,
    },
    contactItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 12,
        padding: SPACING.m,
        marginBottom: SPACING.s,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
    },
    contactItemSelected: {
        borderColor: COLORS.primary,
        backgroundColor: `${COLORS.primary}05`,
    },
    contactAvatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
    contactInfo: {
        flex: 1,
        marginLeft: SPACING.m,
    },
    contactName: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
    },
    contactEmail: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginTop: 2,
    },
    checkbox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 2,
        borderColor: COLORS.lightGray,
        justifyContent: 'center',
        alignItems: 'center',
    },
    checkboxSelected: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    emptyContainer: {
        alignItems: 'center',
        paddingVertical: SPACING.xl * 2,
    },
    emptyText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
        marginTop: SPACING.m,
    },
    linkSection: {
        padding: SPACING.m,
    },
    linkCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: SPACING.l,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.lightGray,
        marginBottom: SPACING.m,
    },
    linkIconContainer: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: `${COLORS.primary}15`,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    linkTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.xs,
    },
    linkDescription: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        textAlign: 'center',
        marginBottom: SPACING.m,
    },
    linkBox: {
        backgroundColor: COLORS.background,
        borderRadius: 8,
        padding: SPACING.m,
        width: '100%',
        marginBottom: SPACING.m,
    },
    linkText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        textAlign: 'center',
    },
    linkActions: {
        flexDirection: 'row',
        gap: SPACING.m,
    },
    linkButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.s,
        paddingHorizontal: SPACING.l,
        borderRadius: 8,
    },
    linkButtonSecondary: {
        backgroundColor: `${COLORS.primary}15`,
    },
    linkButtonText: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.white,
        marginLeft: SPACING.xs,
    },
    linkButtonTextSecondary: {
        color: COLORS.primary,
    },
    qrCard: {
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: SPACING.l,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: COLORS.lightGray,
    },
    qrPlaceholder: {
        width: 160,
        height: 160,
        backgroundColor: COLORS.background,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    qrText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
});

export default AddMemberScreen;
