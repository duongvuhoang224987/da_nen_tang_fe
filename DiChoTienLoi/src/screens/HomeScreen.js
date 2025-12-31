import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const HomeScreen = ({ navigation }) => {
    const categories = [
        { id: '1', name: 'Rau củ', icon: '🥬' },
        { id: '2', name: 'Trái cây', icon: '🍎' },
        { id: '3', name: 'Thịt', icon: '🥩' },
        { id: '4', name: 'Hải sản', icon: '🦐' },
        { id: '5', name: 'Sữa', icon: '🥛' },
    ];

    const products = [
        { id: '1', name: 'Táo Mỹ', price: '50.000đ', discount: '-20%' },
        { id: '2', name: 'Bánh Mì', price: '15.000đ', discount: null },
        { id: '3', name: 'Sữa Tươi', price: '30.000đ', discount: '-10%' },
        { id: '4', name: 'Thịt Bò', price: '180.000đ', discount: null },
        { id: '5', name: 'Cá Hồi', price: '250.000đ', discount: '-15%' },
        { id: '6', name: 'Rau Xà Lách', price: '20.000đ', discount: null },
    ];

    const renderCategory = ({ item }) => (
        <TouchableOpacity style={styles.categoryItem}>
            <View style={styles.categoryIcon}>
                <Text style={styles.categoryEmoji}>{item.icon}</Text>
            </View>
            <Text style={styles.categoryName}>{item.name}</Text>
        </TouchableOpacity>
    );

    const renderProduct = ({ item }) => (
        <TouchableOpacity
            style={styles.productCard}
            onPress={() => navigation.navigate('ProductDetail', { product: item })}
        >
            {item.discount && (
                <View style={styles.discountBadge}>
                    <Text style={styles.discountText}>{item.discount}</Text>
                </View>
            )}
            <View style={styles.productImage}>
                <Ionicons name="image-outline" size={40} color={COLORS.lightGray} />
            </View>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>{item.price}</Text>
            <TouchableOpacity style={styles.addButton}>
                <Ionicons name="add" size={20} color={COLORS.white} />
            </TouchableOpacity>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Xin chào! 👋</Text>
                        <Text style={styles.headerTitle}>Bạn muốn mua gì hôm nay?</Text>
                    </View>
                </View>

                {/* Search Bar */}
                <View style={styles.searchContainer}>
                    <Ionicons name="search-outline" size={20} color={COLORS.darkGray} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Tìm kiếm sản phẩm..."
                        placeholderTextColor={COLORS.darkGray}
                    />
                </View>

                {/* Categories */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Danh mục</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAll}>Xem tất cả</Text>
                    </TouchableOpacity>
                </View>
                <FlatList
                    horizontal
                    data={categories}
                    renderItem={renderCategory}
                    keyExtractor={item => item.id}
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.categoryList}
                />

                {/* Products */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Sản phẩm phổ biến</Text>
                    <TouchableOpacity>
                        <Text style={styles.seeAll}>Xem tất cả</Text>
                    </TouchableOpacity>
                </View>
                <FlatList
                    data={products}
                    renderItem={renderProduct}
                    keyExtractor={item => item.id}
                    numColumns={2}
                    scrollEnabled={false}
                    contentContainerStyle={styles.productList}
                />
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        paddingHorizontal: SPACING.m,
        paddingTop: SPACING.m,
        paddingBottom: SPACING.s,
    },
    greeting: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
    },
    headerTitle: {
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        color: COLORS.black,
        marginTop: SPACING.xs,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        marginHorizontal: SPACING.m,
        marginVertical: SPACING.m,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 2,
    },
    searchInput: {
        flex: 1,
        marginLeft: SPACING.s,
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: SPACING.m,
        marginTop: SPACING.m,
        marginBottom: SPACING.s,
    },
    sectionTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: 'bold',
        color: COLORS.black,
    },
    seeAll: {
        fontSize: FONT_SIZE.small,
        color: COLORS.primary,
        fontWeight: '600',
    },
    categoryList: {
        paddingHorizontal: SPACING.m,
    },
    categoryItem: {
        alignItems: 'center',
        marginRight: SPACING.m,
    },
    categoryIcon: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    categoryEmoji: {
        fontSize: 28,
    },
    categoryName: {
        fontSize: FONT_SIZE.small,
        color: COLORS.black,
        marginTop: SPACING.xs,
    },
    productList: {
        paddingHorizontal: SPACING.s,
        paddingBottom: SPACING.xl,
    },
    productCard: {
        flex: 1,
        backgroundColor: COLORS.white,
        margin: SPACING.s,
        padding: SPACING.m,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
    },
    discountBadge: {
        position: 'absolute',
        top: SPACING.s,
        left: SPACING.s,
        backgroundColor: COLORS.secondary,
        paddingHorizontal: SPACING.s,
        paddingVertical: 2,
        borderRadius: 4,
        zIndex: 1,
    },
    discountText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.small,
        fontWeight: 'bold',
    },
    productImage: {
        height: 100,
        backgroundColor: COLORS.gray,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    productName: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.xs,
    },
    productPrice: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.primary,
        fontWeight: 'bold',
    },
    addButton: {
        position: 'absolute',
        bottom: SPACING.m,
        right: SPACING.m,
        backgroundColor: COLORS.primary,
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
});

export default HomeScreen;
