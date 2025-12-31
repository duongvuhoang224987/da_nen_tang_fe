import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const ProductDetailScreen = ({ route, navigation }) => {
    const { product } = route.params || { product: { name: 'Unknown', price: '0đ' } };
    const [quantity, setQuantity] = useState(1);

    const increaseQuantity = () => setQuantity(q => q + 1);
    const decreaseQuantity = () => setQuantity(q => (q > 1 ? q - 1 : 1));

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Product Image */}
                <View style={styles.imageContainer}>
                    <Ionicons name="image-outline" size={80} color={COLORS.lightGray} />
                </View>

                {/* Product Info */}
                <View style={styles.infoContainer}>
                    <View style={styles.titleRow}>
                        <Text style={styles.name}>{product.name}</Text>
                        <TouchableOpacity>
                            <Ionicons name="heart-outline" size={28} color={COLORS.darkGray} />
                        </TouchableOpacity>
                    </View>

                    <Text style={styles.price}>{product.price}</Text>

                    {/* Quantity Selector */}
                    <View style={styles.quantityContainer}>
                        <Text style={styles.quantityLabel}>Số lượng:</Text>
                        <View style={styles.quantitySelector}>
                            <TouchableOpacity style={styles.quantityButton} onPress={decreaseQuantity}>
                                <Ionicons name="remove" size={20} color={COLORS.black} />
                            </TouchableOpacity>
                            <Text style={styles.quantityValue}>{quantity}</Text>
                            <TouchableOpacity style={[styles.quantityButton, styles.quantityButtonActive]} onPress={increaseQuantity}>
                                <Ionicons name="add" size={20} color={COLORS.white} />
                            </TouchableOpacity>
                        </View>
                    </View>

                    {/* Description */}
                    <View style={styles.descriptionContainer}>
                        <Text style={styles.descriptionTitle}>Mô tả sản phẩm</Text>
                        <Text style={styles.description}>
                            Sản phẩm tươi ngon, được nhập khẩu trực tiếp từ nguồn uy tín.
                            Đảm bảo chất lượng và an toàn vệ sinh thực phẩm.
                            Giao hàng nhanh chóng trong vòng 2 giờ.
                        </Text>
                    </View>

                    {/* Nutrition Info */}
                    <View style={styles.nutritionContainer}>
                        <Text style={styles.descriptionTitle}>Thông tin dinh dưỡng</Text>
                        <View style={styles.nutritionRow}>
                            <View style={styles.nutritionItem}>
                                <Text style={styles.nutritionValue}>52</Text>
                                <Text style={styles.nutritionLabel}>Calo</Text>
                            </View>
                            <View style={styles.nutritionItem}>
                                <Text style={styles.nutritionValue}>0.2g</Text>
                                <Text style={styles.nutritionLabel}>Chất béo</Text>
                            </View>
                            <View style={styles.nutritionItem}>
                                <Text style={styles.nutritionValue}>14g</Text>
                                <Text style={styles.nutritionLabel}>Carbs</Text>
                            </View>
                            <View style={styles.nutritionItem}>
                                <Text style={styles.nutritionValue}>0.3g</Text>
                                <Text style={styles.nutritionLabel}>Protein</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Add to Cart Footer */}
            <View style={styles.footer}>
                <View style={styles.totalContainer}>
                    <Text style={styles.totalLabel}>Tổng cộng</Text>
                    <Text style={styles.totalValue}>{product.price}</Text>
                </View>
                <TouchableOpacity style={styles.addToCartButton}>
                    <Ionicons name="cart-outline" size={24} color={COLORS.white} />
                    <Text style={styles.addToCartText}>Thêm vào giỏ</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    imageContainer: {
        width: '100%',
        height: 280,
        backgroundColor: COLORS.white,
        justifyContent: 'center',
        alignItems: 'center',
    },
    infoContainer: {
        padding: SPACING.m,
    },
    titleRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    name: {
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        color: COLORS.black,
        flex: 1,
    },
    price: {
        fontSize: FONT_SIZE.xxlarge,
        color: COLORS.primary,
        fontWeight: 'bold',
        marginBottom: SPACING.m,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.white,
        padding: SPACING.m,
        borderRadius: 12,
        marginBottom: SPACING.m,
    },
    quantityLabel: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        fontWeight: '600',
    },
    quantitySelector: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityButton: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: COLORS.gray,
        justifyContent: 'center',
        alignItems: 'center',
    },
    quantityButtonActive: {
        backgroundColor: COLORS.primary,
    },
    quantityValue: {
        fontSize: FONT_SIZE.large,
        fontWeight: 'bold',
        marginHorizontal: SPACING.m,
        minWidth: 30,
        textAlign: 'center',
    },
    descriptionContainer: {
        backgroundColor: COLORS.white,
        padding: SPACING.m,
        borderRadius: 12,
        marginBottom: SPACING.m,
    },
    descriptionTitle: {
        fontSize: FONT_SIZE.medium,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: SPACING.s,
    },
    description: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
        lineHeight: 24,
    },
    nutritionContainer: {
        backgroundColor: COLORS.white,
        padding: SPACING.m,
        borderRadius: 12,
    },
    nutritionRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    nutritionItem: {
        alignItems: 'center',
        flex: 1,
    },
    nutritionValue: {
        fontSize: FONT_SIZE.large,
        fontWeight: 'bold',
        color: COLORS.primary,
    },
    nutritionLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginTop: SPACING.xs,
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        flexDirection: 'row',
        padding: SPACING.m,
        backgroundColor: COLORS.white,
        borderTopWidth: 1,
        borderTopColor: COLORS.lightGray,
        alignItems: 'center',
    },
    totalContainer: {
        flex: 1,
    },
    totalLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
    totalValue: {
        fontSize: FONT_SIZE.large,
        fontWeight: 'bold',
        color: COLORS.black,
    },
    addToCartButton: {
        flexDirection: 'row',
        backgroundColor: COLORS.primary,
        paddingVertical: SPACING.m,
        paddingHorizontal: SPACING.l,
        borderRadius: 12,
        alignItems: 'center',
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 5,
    },
    addToCartText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.medium,
        fontWeight: 'bold',
        marginLeft: SPACING.s,
    },
});

export default ProductDetailScreen;
