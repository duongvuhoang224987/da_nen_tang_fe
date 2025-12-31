import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView } from 'react-native';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';

const CartScreen = () => {
    const cartItems = [
        { id: '1', name: 'Táo Mỹ', price: '50.000đ', quantity: 2 },
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Giỏ Hàng</Text>
            </View>
            <View style={styles.content}>
                <Text style={styles.emptyText}>Giỏ hàng của bạn đang trống (Demo)</Text>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        padding: SPACING.m,
        backgroundColor: COLORS.white,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    headerTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: 'bold',
        color: COLORS.black,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
    },
});

export default CartScreen;
