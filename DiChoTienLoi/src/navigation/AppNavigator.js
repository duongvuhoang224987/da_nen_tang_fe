import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

import OnboardingScreen from '../screens/OnboardingScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import VerifyEmailScreen from '../screens/VerifyEmailScreen';
import HomeScreen from '../screens/HomeScreen';
import CartScreen from '../screens/CartScreen';
import ShopScreen from '../screens/ShopScreen';
import FridgeScreen from '../screens/FridgeScreen';
import ProductDetailScreen from '../screens/ProductDetailScreen';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import ChangePasswordScreen from '../screens/ChangePasswordScreen';
import UploadProfilePhotoScreen from '../screens/UploadProfilePhotoScreen';
import MyGroupsScreen from '../screens/MyGroupsScreen';
import GroupMembersScreen from '../screens/GroupMembersScreen';
import CreateGroupScreen from '../screens/CreateGroupScreen';
import AddMemberScreen from '../screens/AddMemberScreen';
import AdminScreen from '../screens/AdminScreen';
import { COLORS } from '../constants/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarActiveTintColor: COLORS.primary,
                tabBarInactiveTintColor: COLORS.darkGray,
                tabBarStyle: {
                    height: 60,
                    paddingBottom: 8,
                    paddingTop: 8,
                },
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName;

                    if (route.name === 'Home') {
                        iconName = focused ? 'home' : 'home-outline';
                        return <Ionicons name={iconName} size={size} color={color} />;
                    } else if (route.name === 'Shop') {
                        iconName = focused ? 'cart' : 'cart-outline';
                        return <Ionicons name={iconName} size={size} color={color} />;
                    } else if (route.name === 'Fridge') {
                        iconName = focused ? 'fridge' : 'fridge-outline';
                        return <MaterialCommunityIcons name={iconName} size={size} color={color} />;
                    } else if (route.name === 'Profile') {
                        iconName = focused ? 'person' : 'person-outline';
                        return <Ionicons name={iconName} size={size} color={color} />;
                    }

                    return <Ionicons name="home-outline" size={size} color={color} />;
                },
            })}
        >
            <Tab.Screen name="Home" component={HomeScreen} />
            <Tab.Screen name="Shop" component={ShopScreen} />
            <Tab.Screen name="Fridge" component={FridgeScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator screenOptions={{ headerShown: false }}>
                <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="SignUp" component={SignUpScreen} />
                <Stack.Screen name="VerifyEmail" component={VerifyEmailScreen} />
                <Stack.Screen name="MainTabs" component={TabNavigator} />
                <Stack.Screen name="EditProfile" component={EditProfileScreen} />
                <Stack.Screen name="ChangePassword" component={ChangePasswordScreen} />
                <Stack.Screen name="UploadProfilePhoto" component={UploadProfilePhotoScreen} />
                <Stack.Screen name="MyGroups" component={MyGroupsScreen} />
                <Stack.Screen name="GroupMembers" component={GroupMembersScreen} />
                <Stack.Screen name="CreateGroup" component={CreateGroupScreen} />
                <Stack.Screen name="AddMember" component={AddMemberScreen} />
                <Stack.Screen
                    name="ProductDetail"
                    component={ProductDetailScreen}
                    options={{
                        headerShown: true,
                        title: 'Chi tiết sản phẩm',
                        headerBackTitleVisible: false,
                        headerTintColor: COLORS.black,
                        headerStyle: {
                            backgroundColor: COLORS.white,
                        },
                    }}
                />
                <Stack.Screen name="Admin" component={AdminScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
