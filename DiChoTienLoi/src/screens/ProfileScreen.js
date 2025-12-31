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
import { Ionicons, MaterialCommunityIcons, Feather } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const ProfileScreen = ({ navigation }) => {
    const insets = useSafeAreaInsets();

    // Mock user data - replace with actual user data from context/state
    const user = {
        name: 'Sarah Johnson',
        email: 'sarah.j@email.com',
        avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    };

    const menuItems = [
        {
            id: 'groups',
            icon: 'account-group-outline',
            iconType: 'MaterialCommunityIcons',
            label: 'Nhóm của tôi',
            onPress: () => navigation.navigate('MyGroups'),
        },
        {
            id: 'language',
            icon: 'web',
            iconType: 'MaterialCommunityIcons',
            label: 'Ngôn ngữ & Múi giờ',
            onPress: () => { },
        },
        {
            id: 'password',
            icon: 'lock',
            iconType: 'Feather',
            label: 'Đổi mật khẩu',
            onPress: () => { },
        },
    ];

    const handleLogout = () => {
        navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
        });
    };

    const renderIcon = (item) => {
        const iconColor = COLORS.primary;
        const iconSize = 24;

        if (item.iconType === 'MaterialCommunityIcons') {
            return <MaterialCommunityIcons name={item.icon} size={iconSize} color={iconColor} />;
        } else if (item.iconType === 'Feather') {
            return <Feather name={item.icon} size={iconSize} color={iconColor} />;
        }
        return <Ionicons name={item.icon} size={iconSize} color={iconColor} />;
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

            {/* Header */}
            <View style={[styles.header, { paddingTop: insets.top + SPACING.m }]}>
                <Text style={styles.headerTitle}>Hồ sơ</Text>
                <TouchableOpacity style={styles.settingsButton}>
                    <Ionicons name="settings-outline" size={24} color={COLORS.white} />
                </TouchableOpacity>
            </View>

            <ScrollView
                style={styles.content}
                showsVerticalScrollIndicator={false}
            >
                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <View style={styles.profileInfo}>
                        <Image
                            source={{ uri: user.avatar }}
                            style={styles.avatar}
                        />
                        <View style={styles.userInfo}>
                            <Text style={styles.userName}>{user.name}</Text>
                            <Text style={styles.userEmail}>{user.email}</Text>
                        </View>
                    </View>

                    <TouchableOpacity
                        style={styles.editProfileButton}
                        onPress={() => navigation.navigate('EditProfile')}
                    >
                        <Text style={styles.editProfileText}>Chỉnh sửa hồ sơ</Text>
                    </TouchableOpacity>
                </View>

                {/* Menu Items */}
                <View style={styles.menuContainer}>
                    {menuItems.map((item) => (
                        <TouchableOpacity
                            key={item.id}
                            style={styles.menuItem}
                            onPress={item.onPress}
                        >
                            <View style={styles.menuItemLeft}>
                                <View style={styles.iconContainer}>
                                    {renderIcon(item)}
                                </View>
                                <Text style={styles.menuItemLabel}>{item.label}</Text>
                            </View>
                            <Ionicons name="chevron-forward" size={20} color={COLORS.lightGray} />
                        </TouchableOpacity>
                    ))}

                    {/* Logout Button */}
                    <TouchableOpacity
                        style={styles.menuItem}
                        onPress={handleLogout}
                    >
                        <View style={styles.menuItemLeft}>
                            <View style={styles.iconContainer}>
                                <Ionicons name="log-out-outline" size={24} color={COLORS.primary} />
                            </View>
                            <Text style={[styles.menuItemLabel, styles.logoutText]}>Đăng xuất</Text>
                        </View>
                    </TouchableOpacity>
                </View>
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
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.l,
        paddingBottom: SPACING.xl,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        borderBottomLeftRadius: 0,
        borderBottomRightRadius: 0,
    },
    headerTitle: {
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        color: COLORS.white,
    },
    settingsButton: {
        padding: SPACING.xs,
    },
    content: {
        flex: 1,
        marginTop: -SPACING.m,
    },
    profileCard: {
        backgroundColor: COLORS.white,
        marginHorizontal: SPACING.m,
        borderRadius: 16,
        padding: SPACING.l,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
    },
    profileInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.l,
    },
    avatar: {
        width: 70,
        height: 70,
        borderRadius: 35,
        borderWidth: 3,
        borderColor: COLORS.primary,
    },
    userInfo: {
        marginLeft: SPACING.m,
        flex: 1,
    },
    userName: {
        fontSize: FONT_SIZE.large,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: SPACING.xs,
    },
    userEmail: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
    editProfileButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.m,
        borderRadius: 25,
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    editProfileText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
    },
    menuContainer: {
        backgroundColor: COLORS.white,
        marginHorizontal: SPACING.m,
        marginTop: SPACING.l,
        marginBottom: SPACING.xl,
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.l,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray,
    },
    menuItemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconContainer: {
        width: 40,
        height: 40,
        justifyContent: 'center',
        alignItems: 'center',
    },
    menuItemLabel: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        marginLeft: SPACING.m,
        fontWeight: '500',
    },
    logoutText: {
        color: COLORS.primary,
    },
});

export default ProfileScreen;
