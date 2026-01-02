import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    FlatList,
    Alert,
    TextInput,
    Modal,
    ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';
import * as foodApi from '../services/foodApi';

const AdminScreen = ({ navigation }) => {
    const [activeTab, setActiveTab] = useState('categories'); // 'categories' or 'units'
    const [loading, setLoading] = useState(false);
    const [data, setData] = useState([]);

    // Form State
    const [showModal, setShowModal] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        icon: '', // for category
        fullName: '', // for unit
    });

    useEffect(() => {
        loadData();
    }, [activeTab]);

    const loadData = async () => {
        setLoading(true);
        try {
            if (activeTab === 'categories') {
                const categories = await foodApi.fetchCategories();
                setData(categories);
            } else {
                const units = await foodApi.fetchUnits();
                setData(units);
            }
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể tải dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = () => {
        setIsEditing(false);
        setSelectedItem(null);
        setFormData({ name: '', icon: '', fullName: '' });
        setShowModal(true);
    };

    const handleEdit = (item) => {
        setIsEditing(true);
        setSelectedItem(item);
        setFormData({
            name: item.name,
            icon: item.icon || '',
            fullName: item.fullName || '',
        });
        setShowModal(true);
    };

    const handleDelete = (item) => {
        Alert.alert(
            'Xác nhận xóa',
            `Bạn có chắc chắn muốn xóa "${item.name}"?`,
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xóa',
                    style: 'destructive',
                    onPress: async () => {
                        setLoading(true);
                        try {
                            if (activeTab === 'categories') {
                                await foodApi.deleteCategory(item.id);
                            } else {
                                await foodApi.deleteUnit(item.id);
                            }
                            await loadData();
                        } catch (error) {
                            Alert.alert('Lỗi', 'Không thể xóa mục này');
                        } finally {
                            setLoading(false);
                        }
                    },
                },
            ]
        );
    };

    const handleSave = async () => {
        if (!formData.name.trim()) {
            Alert.alert('Lỗi', 'Vui lòng nhập tên');
            return;
        }

        setLoading(true);
        try {
            if (activeTab === 'categories') {
                const categoryData = { name: formData.name, icon: formData.icon || '📦' };
                if (isEditing) {
                    await foodApi.updateCategory(selectedItem.id, categoryData);
                } else {
                    await foodApi.createCategory(categoryData);
                }
            } else {
                const unitData = { name: formData.name, fullName: formData.fullName || formData.name };
                if (isEditing) {
                    await foodApi.updateUnit(selectedItem.id, unitData);
                } else {
                    await foodApi.createUnit(unitData);
                }
            }
            await loadData();
            setShowModal(false);
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể lưu dữ liệu');
        } finally {
            setLoading(false);
        }
    };

    const renderItem = ({ item }) => (
        <View style={styles.card}>
            <View style={styles.cardContent}>
                {activeTab === 'categories' ? (
                    <Text style={styles.cardIcon}>{item.icon}</Text>
                ) : null}
                <View>
                    <Text style={styles.cardTitle}>{item.name}</Text>
                    {activeTab === 'units' && item.fullName && (
                        <Text style={styles.cardSubtitle}>{item.fullName}</Text>
                    )}
                </View>
            </View>
            <View style={styles.cardActions}>
                <TouchableOpacity onPress={() => handleEdit(item)} style={styles.actionBtn}>
                    <Ionicons name="create-outline" size={20} color={COLORS.primary} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => handleDelete(item)} style={styles.actionBtn}>
                    <Ionicons name="trash-outline" size={20} color="#FF4444" />
                </TouchableOpacity>
            </View>
        </View>
    );

    return (
        <SafeAreaView style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color={COLORS.black} />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>Quản trị hệ thống</Text>
                <View style={{ width: 40 }} />
            </View>

            {/* Tabs */}
            <View style={styles.tabsContainer}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'categories' && styles.activeTab]}
                    onPress={() => setActiveTab('categories')}
                >
                    <Text style={[styles.tabText, activeTab === 'categories' && styles.activeTabText]}>
                        Phân loại
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'units' && styles.activeTab]}
                    onPress={() => setActiveTab('units')}
                >
                    <Text style={[styles.tabText, activeTab === 'units' && styles.activeTabText]}>
                        Đơn vị tính
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Content */}
            {loading && data.length === 0 ? (
                <View style={styles.centerContainer}>
                    <ActivityIndicator size="large" color={COLORS.primary} />
                </View>
            ) : (
                <FlatList
                    data={data}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContainer}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>Chưa có dữ liệu</Text>
                    }
                />
            )}

            {/* FAB */}
            <TouchableOpacity style={styles.fab} onPress={handleAdd}>
                <Ionicons name="add" size={30} color={COLORS.white} />
            </TouchableOpacity>

            {/* Add/Edit Modal */}
            <Modal
                visible={showModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <View style={styles.modalHeader}>
                            <Text style={styles.modalTitle}>
                                {isEditing ? 'Cập nhật' : 'Thêm mới'} {activeTab === 'categories' ? 'Phân loại' : 'Đơn vị'}
                            </Text>
                            <TouchableOpacity onPress={() => setShowModal(false)}>
                                <Ionicons name="close" size={24} color={COLORS.gray} />
                            </TouchableOpacity>
                        </View>

                        <View style={styles.modalBody}>
                            <Text style={styles.label}>Tên {activeTab === 'categories' ? 'loại' : 'đơn vị'} *</Text>
                            <TextInput
                                style={styles.input}
                                value={formData.name}
                                onChangeText={(text) => setFormData({ ...formData, name: text })}
                                placeholder={activeTab === 'categories' ? "VD: Rau củ" : "VD: kg"}
                            />

                            {activeTab === 'categories' ? (
                                <>
                                    <Text style={styles.label}>Icon (Emoji)</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={formData.icon}
                                        onChangeText={(text) => setFormData({ ...formData, icon: text })}
                                        placeholder="VD: 🥬"
                                    />
                                </>
                            ) : (
                                <>
                                    <Text style={styles.label}>Tên đầy đủ</Text>
                                    <TextInput
                                        style={styles.input}
                                        value={formData.fullName}
                                        onChangeText={(text) => setFormData({ ...formData, fullName: text })}
                                        placeholder="VD: Kilogram"
                                    />
                                </>
                            )}

                            <TouchableOpacity
                                style={styles.saveButton}
                                onPress={handleSave}
                                disabled={loading}
                            >
                                {loading ? (
                                    <ActivityIndicator color={COLORS.white} />
                                ) : (
                                    <Text style={styles.saveButtonText}>Lưu lại</Text>
                                )}
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background || '#F8F9FA',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.m,
        backgroundColor: COLORS.white,
    },
    headerTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: 'bold',
        color: COLORS.black,
    },
    centerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    tabsContainer: {
        flexDirection: 'row',
        padding: SPACING.m,
        backgroundColor: COLORS.white,
        marginBottom: SPACING.s,
    },
    tab: {
        flex: 1,
        paddingVertical: SPACING.s,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    activeTab: {
        borderBottomColor: COLORS.primary,
    },
    tabText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray || '#666',
        fontWeight: '500',
    },
    activeTabText: {
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    listContainer: {
        padding: SPACING.m,
    },
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.white,
        padding: SPACING.m,
        borderRadius: 12,
        marginBottom: SPACING.s,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 2,
    },
    cardContent: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    cardIcon: {
        fontSize: 24,
        marginRight: SPACING.m,
    },
    cardTitle: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
    },
    cardSubtitle: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray || '#888',
        marginTop: 2,
    },
    cardActions: {
        flexDirection: 'row',
    },
    actionBtn: {
        padding: SPACING.s,
        marginLeft: SPACING.s,
    },
    fab: {
        position: 'absolute',
        right: SPACING.l,
        bottom: SPACING.l,
        width: 56,
        height: 56,
        borderRadius: 28,
        backgroundColor: COLORS.primary,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 4,
        elevation: 6,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: SPACING.xl,
        color: COLORS.darkGray || '#888',
        fontSize: FONT_SIZE.medium,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'center',
        padding: SPACING.m,
    },
    modalContent: {
        backgroundColor: COLORS.white,
        borderRadius: 20,
        overflow: 'hidden',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: SPACING.m,
        borderBottomWidth: 1,
        borderBottomColor: '#EEEEEE',
    },
    modalTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: 'bold',
    },
    modalBody: {
        padding: SPACING.m,
    },
    label: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '500',
        marginBottom: SPACING.xs,
        marginTop: SPACING.s,
    },
    input: {
        borderWidth: 1,
        borderColor: '#DDDDDD',
        borderRadius: 10,
        padding: SPACING.m,
        fontSize: FONT_SIZE.medium,
    },
    saveButton: {
        backgroundColor: COLORS.primary,
        padding: SPACING.m,
        borderRadius: 10,
        alignItems: 'center',
        marginTop: SPACING.l,
    },
    saveButtonText: {
        color: COLORS.white,
        fontWeight: 'bold',
        fontSize: FONT_SIZE.medium,
    },
});

export default AdminScreen;
