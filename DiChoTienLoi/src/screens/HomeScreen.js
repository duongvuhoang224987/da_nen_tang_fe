import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    SafeAreaView,
    TextInput,
    ScrollView,
    Modal,
    Alert,
    ActivityIndicator,
    Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS, SPACING, FONT_SIZE } from '../constants/theme';
import * as recipeApi from '../services/recipeApi';
import * as foodApi from '../services/foodApi';
import * as ImagePicker from 'expo-image-picker';

// Meal types configuration
const MEAL_TYPES = [
    { id: 'breakfast', name: 'Sáng', icon: 'sunny-outline', color: '#FF9800', time: '07:00' },
    { id: 'lunch', name: 'Trưa', icon: 'partly-sunny-outline', color: '#4CAF50', time: '12:00' },
    { id: 'dinner', name: 'Tối', icon: 'moon-outline', color: '#3F51B5', time: '19:00' },
];

// Available foods for meal planning
const AVAILABLE_FOODS = [
    { id: '1', name: 'Cơm trắng' },
    { id: '2', name: 'Thịt bò xào' },
    { id: '3', name: 'Canh rau củ' },
    { id: '4', name: 'Trứng chiên' },
    { id: '5', name: 'Cá kho tộ' },
    { id: '6', name: 'Gà nướng' },
    { id: '7', name: 'Rau xào' },
    { id: '8', name: 'Phở bò' },
    { id: '9', name: 'Bánh mì' },
    { id: '10', name: 'Sữa tươi' },
];

// Mock meal plans data
const INITIAL_MEAL_PLANS = [
    {
        id: '1',
        type: 'breakfast',
        name: 'Sáng',
        scheduledDate: new Date().toISOString().split('T')[0],
        scheduledTime: '07:00',
        foods: [{ id: '9', name: 'Bánh mì' }, { id: '10', name: 'Sữa tươi' }],
        createdBy: { id: '1', name: 'Nguyễn Văn A' },
        createdAt: new Date(),
        completed: false,
    },
    {
        id: '2',
        type: 'lunch',
        name: 'Trưa',
        scheduledDate: new Date().toISOString().split('T')[0],
        scheduledTime: '12:00',
        foods: [{ id: '1', name: 'Cơm trắng' }, { id: '2', name: 'Thịt bò xào' }, { id: '3', name: 'Canh rau củ' }],
        createdBy: { id: '1', name: 'Nguyễn Văn A' },
        createdAt: new Date(),
        completed: false,
    },
    {
        id: '3',
        type: 'dinner',
        name: 'Tối',
        scheduledDate: new Date().toISOString().split('T')[0],
        scheduledTime: '19:00',
        foods: [{ id: '1', name: 'Cơm trắng' }, { id: '5', name: 'Cá kho tộ' }, { id: '7', name: 'Rau xào' }],
        createdBy: { id: '2', name: 'Trần Thị B' },
        createdAt: new Date(),
        completed: false,
    },
];

const HomeScreen = ({ navigation }) => {
    const [mealPlans, setMealPlans] = useState(INITIAL_MEAL_PLANS);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [showAddModal, setShowAddModal] = useState(false);
    const [showDetailModal, setShowDetailModal] = useState(false);
    const [selectedMealPlan, setSelectedMealPlan] = useState(null);
    const [isEditing, setIsEditing] = useState(false);

    // Form state
    const [formData, setFormData] = useState({
        type: 'breakfast',
        name: 'Sáng',
        scheduledTime: '07:00',
        scheduledDate: new Date().toISOString().split('T')[0],
        selectedFoods: [],
    });

    // Recipe states
    const [recipes, setRecipes] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [showRecipeDetailModal, setShowRecipeDetailModal] = useState(false);
    const [showRecipeFormModal, setShowRecipeFormModal] = useState(false);
    const [isEditingRecipe, setIsEditingRecipe] = useState(false);
    const [recipeLoading, setRecipeLoading] = useState(false);
    const [recipeDetailLoading, setRecipeDetailLoading] = useState(false);

    // Recipe form state
    const [recipeFormData, setRecipeFormData] = useState({
        name: '',
        description: '',
        ingredients: [{ name: '', quantity: '' }],
        createdBy: '',
        imageUrl: '',
    });

    // Food Management states
    const [foods, setFoods] = useState([]);
    const [categories, setCategories] = useState([]);
    const [units, setUnits] = useState([]);
    const [selectedFood, setSelectedFood] = useState(null);
    const [showFoodDetailModal, setShowFoodDetailModal] = useState(false);
    const [showFoodFormModal, setShowFoodFormModal] = useState(false);
    const [isEditingFood, setIsEditingFood] = useState(false);
    const [foodLoading, setFoodLoading] = useState(false);
    const [foodDetailLoading, setFoodDetailLoading] = useState(false);

    // Food form state
    const [foodFormData, setFoodFormData] = useState({
        name: '',
        categoryId: '',
        unitId: '',
        imageUrl: '',
    });

    // Load data on mount
    useEffect(() => {
        loadRecipes();
        loadFoods();
        loadCategoriesAndUnits();
    }, []);

    const loadCategoriesAndUnits = async () => {
        try {
            const [categoriesData, unitsData] = await Promise.all([
                foodApi.fetchCategories(),
                foodApi.fetchUnits(),
            ]);
            setCategories(categoriesData);
            setUnits(unitsData);
        } catch (error) {
            console.log('Error loading categories/units:', error);
        }
    };

    const loadFoods = async () => {
        try {
            setFoodLoading(true);
            const data = await foodApi.fetchFoods();
            setFoods(data);
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể tải danh sách thực phẩm');
        } finally {
            setFoodLoading(false);
        }
    };

    const handleViewFoodDetail = async (food) => {
        try {
            setFoodDetailLoading(true);
            setShowFoodDetailModal(true);
            const fullFood = await foodApi.fetchFoodById(food.id);
            setSelectedFood(fullFood);
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể tải chi tiết thực phẩm');
            setShowFoodDetailModal(false);
        } finally {
            setFoodDetailLoading(false);
        }
    };

    const handleAddFood = () => {
        setIsEditingFood(false);
        setFoodFormData({
            name: '',
            categoryId: categories[0]?.id || '',
            unitId: units[0]?.id || '',
            imageUrl: '',
        });
        setShowFoodFormModal(true);
    };

    const handleEditFood = () => {
        if (!selectedFood) return;
        setIsEditingFood(true);
        setFoodFormData({
            name: selectedFood.name,
            categoryId: selectedFood.categoryId,
            unitId: selectedFood.unitId,
            imageUrl: selectedFood.imageUrl || '',
        });
        setShowFoodDetailModal(false);
        setShowFoodFormModal(true);
    };

    const handleSaveFood = async () => {
        if (!foodFormData.name.trim()) {
            Alert.alert('Lỗi', 'Vui lòng nhập tên thực phẩm');
            return;
        }

        try {
            setFoodLoading(true);
            if (isEditingFood && selectedFood) {
                await foodApi.updateFood(selectedFood.id, foodFormData);
            } else {
                await foodApi.createFood(foodFormData);
            }
            await loadFoods();
            setShowFoodFormModal(false);
            Alert.alert('Thành công', isEditingFood ? 'Đã cập nhật thực phẩm' : 'Đã tạo thực phẩm mới');
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể lưu thực phẩm');
        } finally {
            setFoodLoading(false);
        }
    };

    const handleDeleteFood = () => {
        if (!selectedFood) return;
        Alert.alert(
            'Xác nhận xóa',
            `Bạn có chắc chắn muốn xóa "${selectedFood.name}"?`,
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xóa',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setFoodLoading(true);
                            await foodApi.deleteFood(selectedFood.id);
                            await loadFoods();
                            setShowFoodDetailModal(false);
                            setSelectedFood(null);
                        } catch (error) {
                            Alert.alert('Lỗi', 'Không thể xóa thực phẩm');
                        } finally {
                            setFoodLoading(false);
                        }
                    },
                },
            ]
        );
    };

    // Pick image from device
    const pickFoodImage = async () => {
        try {
            // Request permission
            const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

            if (!permissionResult.granted) {
                Alert.alert('Quyền truy cập', 'Cần cấp quyền truy cập thư viện ảnh để chọn ảnh');
                return;
            }

            // Launch image picker
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [4, 3],
                quality: 0.8,
            });

            if (!result.canceled && result.assets[0]) {
                setFoodFormData(prev => ({ ...prev, imageUrl: result.assets[0].uri }));
            }
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể chọn ảnh');
        }
    };

    const loadRecipes = async () => {
        try {
            setRecipeLoading(true);
            const data = await recipeApi.fetchRecipes();
            setRecipes(data);
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể tải danh sách công thức');
        } finally {
            setRecipeLoading(false);
        }
    };

    // Pick image for recipe
    const pickRecipeImage = async () => {
        if (!ImagePicker) {
            Alert.alert(
                'Chưa cài đặt',
                'Để chọn ảnh từ thiết bị, cần cài package: npm install expo-image-picker',
                [{ text: 'OK' }]
            );
            return;
        }

        try {
            const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (!permissionResult.granted) {
                Alert.alert('Quyền truy cập', 'Cần cấp quyền truy cập thư viện ảnh để chọn ảnh');
                return;
            }

            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                allowsEditing: true,
                aspect: [16, 9],
                quality: 0.8,
            });

            if (!result.canceled && result.assets[0]) {
                setRecipeFormData(prev => ({ ...prev, imageUrl: result.assets[0].uri }));
            }
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể chọn ảnh');
        }
    };

    const handleViewRecipeDetail = async (recipe) => {
        try {
            setRecipeDetailLoading(true);
            setShowRecipeDetailModal(true);
            const fullRecipe = await recipeApi.fetchRecipeById(recipe.id);
            setSelectedRecipe(fullRecipe);
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể tải chi tiết công thức');
            setShowRecipeDetailModal(false);
        } finally {
            setRecipeDetailLoading(false);
        }
    };

    const handleAddRecipe = () => {
        setIsEditingRecipe(false);
        setRecipeFormData({
            name: '',
            description: '',
            ingredients: [{ name: '', quantity: '' }],
            createdBy: '',
            imageUrl: '',
        });
        setShowRecipeFormModal(true);
    };

    const handleEditRecipe = () => {
        if (!selectedRecipe) return;
        setIsEditingRecipe(true);
        setRecipeFormData({
            name: selectedRecipe.name,
            description: selectedRecipe.description,
            ingredients: [...selectedRecipe.ingredients],
            createdBy: selectedRecipe.createdBy,
            imageUrl: selectedRecipe.imageUrl,
        });
        setShowRecipeDetailModal(false);
        setShowRecipeFormModal(true);
    };

    const handleSaveRecipe = async () => {
        if (!recipeFormData.name.trim()) {
            Alert.alert('Lỗi', 'Vui lòng nhập tên công thức');
            return;
        }

        try {
            setRecipeLoading(true);
            if (isEditingRecipe && selectedRecipe) {
                await recipeApi.updateRecipe(selectedRecipe.id, recipeFormData);
            } else {
                await recipeApi.createRecipe(recipeFormData);
            }
            await loadRecipes();
            setShowRecipeFormModal(false);
            Alert.alert('Thành công', isEditingRecipe ? 'Đã cập nhật công thức' : 'Đã tạo công thức mới');
        } catch (error) {
            Alert.alert('Lỗi', 'Không thể lưu công thức');
        } finally {
            setRecipeLoading(false);
        }
    };

    const handleDeleteRecipe = () => {
        if (!selectedRecipe) return;
        Alert.alert(
            'Xác nhận xóa',
            `Bạn có chắc chắn muốn xóa công thức "${selectedRecipe.name}"?`,
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xóa',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            setRecipeLoading(true);
                            await recipeApi.deleteRecipe(selectedRecipe.id);
                            await loadRecipes();
                            setShowRecipeDetailModal(false);
                            setSelectedRecipe(null);
                        } catch (error) {
                            Alert.alert('Lỗi', 'Không thể xóa công thức');
                        } finally {
                            setRecipeLoading(false);
                        }
                    },
                },
            ]
        );
    };

    const addIngredient = () => {
        setRecipeFormData(prev => ({
            ...prev,
            ingredients: [...prev.ingredients, { name: '', quantity: '' }],
        }));
    };

    const updateIngredient = (index, field, value) => {
        setRecipeFormData(prev => ({
            ...prev,
            ingredients: prev.ingredients.map((ing, i) =>
                i === index ? { ...ing, [field]: value } : ing
            ),
        }));
    };

    const removeIngredient = (index) => {
        if (recipeFormData.ingredients.length <= 1) return;
        setRecipeFormData(prev => ({
            ...prev,
            ingredients: prev.ingredients.filter((_, i) => i !== index),
        }));
    };

    // Get meal plans for selected date
    const filteredMealPlans = mealPlans.filter(
        (plan) => plan.scheduledDate === selectedDate
    );

    // Get meal status
    const getMealStatus = (plan) => {
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        const currentTime = now.getHours() * 60 + now.getMinutes();
        const [hours, minutes] = plan.scheduledTime.split(':').map(Number);
        const mealTime = hours * 60 + minutes;

        if (plan.completed) {
            return { text: 'Hoàn thành', color: '#2196F3', icon: 'checkmark-circle' };
        }

        if (plan.scheduledDate < today) {
            return { text: 'Đã qua', color: '#FF4444', icon: 'close-circle' };
        }

        if (plan.scheduledDate === today && currentTime > mealTime + 60) {
            return { text: 'Đã qua', color: '#FF4444', icon: 'close-circle' };
        }

        return { text: 'Đang chờ', color: '#4CAF50', icon: 'time' };
    };

    // Get meal type info
    const getMealTypeInfo = (typeId) => {
        return MEAL_TYPES.find((t) => t.id === typeId) || MEAL_TYPES[0];
    };

    // Format date for display
    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('vi-VN', {
            weekday: 'long',
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
        });
    };

    // Generate date options (today + next 6 days)
    const getDateOptions = () => {
        const dates = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            dates.push({
                value: date.toISOString().split('T')[0],
                label: i === 0 ? 'Hôm nay' : i === 1 ? 'Ngày mai' : date.toLocaleDateString('vi-VN', { weekday: 'short', day: '2-digit', month: '2-digit' }),
            });
        }
        return dates;
    };

    // Handle add meal plan
    const handleAddMealPlan = () => {
        setIsEditing(false);
        setFormData({
            type: 'breakfast',
            name: 'Sáng',
            scheduledTime: '07:00',
            scheduledDate: selectedDate,
            selectedFoods: [],
        });
        setShowAddModal(true);
    };

    // Handle edit meal plan
    const handleEditMealPlan = (plan) => {
        setIsEditing(true);
        setSelectedMealPlan(plan);
        setFormData({
            type: plan.type,
            name: plan.name,
            scheduledTime: plan.scheduledTime,
            scheduledDate: plan.scheduledDate,
            selectedFoods: plan.foods.map((f) => f.id),
        });
        setShowDetailModal(false);
        setShowAddModal(true);
    };

    // Handle save meal plan
    const handleSaveMealPlan = () => {
        if (formData.selectedFoods.length === 0) {
            Alert.alert('Lỗi', 'Vui lòng chọn ít nhất một món ăn.');
            return;
        }

        const selectedFoodObjects = AVAILABLE_FOODS.filter((f) =>
            formData.selectedFoods.includes(f.id)
        );

        if (isEditing && selectedMealPlan) {
            setMealPlans(
                mealPlans.map((plan) =>
                    plan.id === selectedMealPlan.id
                        ? {
                            ...plan,
                            type: formData.type,
                            name: formData.name,
                            scheduledTime: formData.scheduledTime,
                            foods: selectedFoodObjects,
                        }
                        : plan
                )
            );
        } else {
            const newPlan = {
                id: Date.now().toString(),
                type: formData.type,
                scheduledDate: formData.scheduledDate,
                name: formData.name,
                scheduledDate: selectedDate,
                scheduledTime: formData.scheduledTime,
                foods: selectedFoodObjects,
                createdBy: { id: '1', name: 'Bạn' },
                createdAt: new Date(),
                completed: false,
            };
            setMealPlans([...mealPlans, newPlan]);
        }
        setShowAddModal(false);
    };

    // Handle delete meal plan
    const handleDeleteMealPlan = (plan) => {
        Alert.alert(
            'Xác nhận xóa',
            `Bạn có chắc chắn muốn xóa kế hoạch bữa "${plan.name}"?`,
            [
                { text: 'Hủy', style: 'cancel' },
                {
                    text: 'Xóa',
                    style: 'destructive',
                    onPress: () => {
                        setMealPlans(mealPlans.filter((p) => p.id !== plan.id));
                        setShowDetailModal(false);
                    },
                },
            ]
        );
    };

    // Handle toggle complete
    const handleToggleComplete = (plan) => {
        setMealPlans(
            mealPlans.map((p) =>
                p.id === plan.id ? { ...p, completed: !p.completed } : p
            )
        );
    };

    // Handle view detail
    const handleViewDetail = (plan) => {
        setSelectedMealPlan(plan);
        setShowDetailModal(true);
    };

    // Toggle food selection
    const toggleFoodSelection = (foodId) => {
        setFormData((prev) => ({
            ...prev,
            selectedFoods: prev.selectedFoods.includes(foodId)
                ? prev.selectedFoods.filter((id) => id !== foodId)
                : [...prev.selectedFoods, foodId],
        }));
    };

    // Select meal type
    const selectMealType = (type) => {
        setFormData((prev) => ({
            ...prev,
            type: type.id,
            name: type.name,
            scheduledTime: type.time,
        }));
    };



    const renderMealPlanItem = (plan) => {
        const mealType = getMealTypeInfo(plan.type);
        const status = getMealStatus(plan);

        return (
            <TouchableOpacity
                key={plan.id}
                style={styles.mealPlanCard}
                onPress={() => handleViewDetail(plan)}
                activeOpacity={0.7}
            >
                <View style={[styles.mealIconContainer, { backgroundColor: `${mealType.color}15` }]}>
                    <Ionicons name={mealType.icon} size={28} color={mealType.color} />
                </View>
                <View style={styles.mealPlanInfo}>
                    <View style={styles.mealPlanHeader}>
                        <Text style={styles.mealPlanName}>{plan.name}</Text>
                        <View style={[styles.statusBadge, { backgroundColor: `${status.color}15` }]}>
                            <Ionicons name={status.icon} size={12} color={status.color} />
                            <Text style={[styles.statusText, { color: status.color }]}>{status.text}</Text>
                        </View>
                    </View>
                    <Text style={styles.mealPlanTime}>
                        <Ionicons name="time-outline" size={12} color={COLORS.darkGray} /> {plan.scheduledTime}
                    </Text>
                    <Text style={styles.mealPlanFoods} numberOfLines={1}>
                        {plan.foods.map((f) => f.name).join(', ')}
                    </Text>
                    <Text style={styles.mealPlanCreator}>
                        <Ionicons name="person-outline" size={12} color={COLORS.darkGray} /> {plan.createdBy.name}
                    </Text>
                </View>
                <TouchableOpacity
                    style={styles.completeButton}
                    onPress={() => handleToggleComplete(plan)}
                >
                    <Ionicons
                        name={plan.completed ? 'checkmark-circle' : 'checkmark-circle-outline'}
                        size={24}
                        color={plan.completed ? '#2196F3' : COLORS.lightGray}
                    />
                </TouchableOpacity>
            </TouchableOpacity>
        );
    };

    const renderDetailModal = () => {
        if (!selectedMealPlan) return null;
        const mealType = getMealTypeInfo(selectedMealPlan.type);
        const status = getMealStatus(selectedMealPlan);

        return (
            <Modal
                visible={showDetailModal}
                transparent={true}
                animationType="slide"
                onRequestClose={() => setShowDetailModal(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.detailModalContent}>
                        <TouchableOpacity
                            style={styles.modalCloseButton}
                            onPress={() => setShowDetailModal(false)}
                        >
                            <Ionicons name="close" size={24} color={COLORS.black} />
                        </TouchableOpacity>

                        <View style={[styles.detailIconLarge, { backgroundColor: `${mealType.color}15` }]}>
                            <Ionicons name={mealType.icon} size={48} color={mealType.color} />
                        </View>

                        <Text style={styles.detailTitle}>{selectedMealPlan.name}</Text>

                        <View style={[styles.detailStatusBadge, { backgroundColor: `${status.color}15` }]}>
                            <Ionicons name={status.icon} size={16} color={status.color} />
                            <Text style={[styles.detailStatusText, { color: status.color }]}>{status.text}</Text>
                        </View>

                        <View style={styles.detailSection}>
                            <Text style={styles.detailLabel}>Thời gian</Text>
                            <Text style={styles.detailValue}>
                                {formatDate(selectedMealPlan.scheduledDate)} - {selectedMealPlan.scheduledTime}
                            </Text>
                        </View>

                        <View style={styles.detailSection}>
                            <Text style={styles.detailLabel}>Thực phẩm</Text>
                            <View style={styles.foodTagsContainer}>
                                {selectedMealPlan.foods.map((food) => (
                                    <View key={food.id} style={styles.foodTag}>
                                        <Text style={styles.foodTagText}>{food.name}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>

                        <View style={styles.detailSection}>
                            <Text style={styles.detailLabel}>Người tạo</Text>
                            <Text style={styles.detailValue}>{selectedMealPlan.createdBy.name}</Text>
                        </View>

                        <View style={styles.detailActions}>
                            <TouchableOpacity
                                style={[styles.detailButton, styles.editButton]}
                                onPress={() => handleEditMealPlan(selectedMealPlan)}
                            >
                                <Ionicons name="create-outline" size={20} color={COLORS.primary} />
                                <Text style={styles.editButtonText}>Chỉnh sửa</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.detailButton, styles.deleteButton]}
                                onPress={() => handleDeleteMealPlan(selectedMealPlan)}
                            >
                                <Ionicons name="trash-outline" size={20} color="#FF4444" />
                                <Text style={styles.deleteButtonText}>Xóa</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Modal>
        );
    };

    const renderAddEditModal = () => (
        <Modal
            visible={showAddModal}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowAddModal(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.addModalContent}>
                    <View style={styles.addModalHeader}>
                        <TouchableOpacity onPress={() => setShowAddModal(false)}>
                            <Ionicons name="close" size={24} color={COLORS.black} />
                        </TouchableOpacity>
                        <Text style={styles.addModalTitle}>
                            {isEditing ? 'Cập nhật bữa ăn' : 'Thêm bữa ăn'}
                        </Text>
                        <TouchableOpacity onPress={handleSaveMealPlan}>
                            <Text style={styles.saveButtonText}>Lưu</Text>
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        style={styles.addModalBody}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        {/* Date Selection */}
                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Ngày sử dụng</Text>
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.modalDateSelector}
                            >
                                {getDateOptions().map((date) => (
                                    <TouchableOpacity
                                        key={date.value}
                                        style={[
                                            styles.modalDateOption,
                                            formData.scheduledDate === date.value && styles.modalDateOptionSelected,
                                        ]}
                                        onPress={() => setFormData(prev => ({ ...prev, scheduledDate: date.value }))}
                                    >
                                        <Text
                                            style={[
                                                styles.modalDateOptionText,
                                                formData.scheduledDate === date.value && styles.modalDateOptionTextSelected,
                                            ]}
                                        >
                                            {date.label}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        {/* Meal Type Selection */}
                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Loại bữa ăn</Text>
                            <View style={styles.mealTypeSelector}>
                                {MEAL_TYPES.map((type) => (
                                    <TouchableOpacity
                                        key={type.id}
                                        style={[
                                            styles.mealTypeOption,
                                            formData.type === type.id && {
                                                borderColor: type.color,
                                                backgroundColor: `${type.color}10`,
                                            },
                                        ]}
                                        onPress={() => selectMealType(type)}
                                    >
                                        <View style={[styles.mealTypeIcon, { backgroundColor: `${type.color}20` }]}>
                                            <Ionicons name={type.icon} size={24} color={type.color} />
                                        </View>
                                        <Text
                                            style={[
                                                styles.mealTypeLabel,
                                                formData.type === type.id && { color: type.color, fontWeight: '600' },
                                            ]}
                                        >
                                            {type.name}
                                        </Text>
                                        <Text style={styles.mealTypeTime}>{type.time}</Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Food Selection */}
                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Chọn món ăn *</Text>
                            <View style={styles.foodGrid}>
                                {AVAILABLE_FOODS.map((food) => {
                                    const isSelected = formData.selectedFoods.includes(food.id);
                                    return (
                                        <TouchableOpacity
                                            key={food.id}
                                            style={[
                                                styles.foodOption,
                                                isSelected && styles.foodOptionSelected,
                                            ]}
                                            onPress={() => toggleFoodSelection(food.id)}
                                        >
                                            <Text
                                                style={[
                                                    styles.foodOptionText,
                                                    isSelected && styles.foodOptionTextSelected,
                                                ]}
                                            >
                                                {food.name}
                                            </Text>
                                            {isSelected && (
                                                <Ionicons
                                                    name="checkmark-circle"
                                                    size={16}
                                                    color={COLORS.primary}
                                                />
                                            )}
                                        </TouchableOpacity>
                                    );
                                })}
                            </View>
                        </View>

                        {/* Selected Foods Summary */}
                        {formData.selectedFoods.length > 0 && (
                            <View style={styles.selectedSummary}>
                                <Text style={styles.selectedSummaryTitle}>
                                    Đã chọn {formData.selectedFoods.length} món
                                </Text>
                            </View>
                        )}
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );

    // Recipe Detail Modal
    const renderRecipeDetailModal = () => (
        <Modal
            visible={showRecipeDetailModal}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowRecipeDetailModal(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.recipeDetailModalContent}>
                    <TouchableOpacity
                        style={styles.modalCloseButton}
                        onPress={() => setShowRecipeDetailModal(false)}
                    >
                        <Ionicons name="close" size={24} color={COLORS.black} />
                    </TouchableOpacity>

                    {recipeDetailLoading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={COLORS.primary} />
                            <Text style={styles.loadingText}>Đang tải...</Text>
                        </View>
                    ) : selectedRecipe ? (
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {selectedRecipe.imageUrl && (
                                <Image
                                    source={{ uri: selectedRecipe.imageUrl }}
                                    style={styles.recipeImage}
                                    resizeMode="cover"
                                />
                            )}
                            <Text style={styles.recipeDetailName}>{selectedRecipe.name}</Text>

                            <View style={styles.recipeCreatorRow}>
                                <Ionicons name="person-outline" size={16} color={COLORS.darkGray} />
                                <Text style={styles.recipeCreator}>{selectedRecipe.createdBy}</Text>
                            </View>

                            <Text style={styles.recipeDetailLabel}>Mô tả</Text>
                            <Text style={styles.recipeDescription}>{selectedRecipe.description}</Text>

                            <Text style={styles.recipeDetailLabel}>Nguyên liệu</Text>
                            <View style={styles.ingredientsList}>
                                {selectedRecipe.ingredients.map((ing, index) => (
                                    <View key={index} style={styles.ingredientItem}>
                                        <Text style={styles.ingredientName}>{ing.name}</Text>
                                        <Text style={styles.ingredientQuantity}>{ing.quantity}</Text>
                                    </View>
                                ))}
                            </View>

                            <View style={styles.detailActions}>
                                <TouchableOpacity
                                    style={[styles.detailButton, styles.editButton]}
                                    onPress={handleEditRecipe}
                                >
                                    <Ionicons name="create-outline" size={20} color={COLORS.primary} />
                                    <Text style={styles.editButtonText}>Chỉnh sửa</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.detailButton, styles.deleteButton]}
                                    onPress={handleDeleteRecipe}
                                >
                                    <Ionicons name="trash-outline" size={20} color="#FF4444" />
                                    <Text style={styles.deleteButtonText}>Xóa</Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    ) : null}
                </View>
            </View>
        </Modal>
    );

    // Recipe Form Modal
    const renderRecipeFormModal = () => (
        <Modal
            visible={showRecipeFormModal}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowRecipeFormModal(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.addModalContent}>
                    <View style={styles.addModalHeader}>
                        <TouchableOpacity onPress={() => setShowRecipeFormModal(false)}>
                            <Ionicons name="close" size={24} color={COLORS.black} />
                        </TouchableOpacity>
                        <Text style={styles.addModalTitle}>
                            {isEditingRecipe ? 'Cập nhật công thức' : 'Thêm công thức'}
                        </Text>
                        <TouchableOpacity onPress={handleSaveRecipe} disabled={recipeLoading}>
                            {recipeLoading ? (
                                <ActivityIndicator size="small" color={COLORS.primary} />
                            ) : (
                                <Text style={styles.saveButtonText}>Lưu</Text>
                            )}
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        style={styles.addModalBody}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Tên công thức *</Text>
                            <TextInput
                                style={styles.formInput}
                                value={recipeFormData.name}
                                onChangeText={(text) => setRecipeFormData(prev => ({ ...prev, name: text }))}
                                placeholder="VD: Phở Bò Hà Nội"
                                placeholderTextColor={COLORS.darkGray}
                            />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Mô tả</Text>
                            <TextInput
                                style={[styles.formInput, styles.textArea]}
                                value={recipeFormData.description}
                                onChangeText={(text) => setRecipeFormData(prev => ({ ...prev, description: text }))}
                                placeholder="Mô tả chi tiết về công thức..."
                                placeholderTextColor={COLORS.darkGray}
                                multiline
                                numberOfLines={4}
                            />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Ảnh công thức</Text>

                            {recipeFormData.imageUrl ? (
                                <View style={styles.imagePickerContainer}>
                                    <Image
                                        source={{ uri: recipeFormData.imageUrl }}
                                        style={styles.imagePreview}
                                        resizeMode="cover"
                                    />
                                    <View style={styles.imageActions}>
                                        <TouchableOpacity
                                            style={styles.changeImageBtn}
                                            onPress={pickRecipeImage}
                                        >
                                            <Ionicons name="camera-outline" size={20} color={COLORS.primary} />
                                            <Text style={styles.changeImageText}>Đổi ảnh</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={styles.removeImageBtn}
                                            onPress={() => setRecipeFormData(prev => ({ ...prev, imageUrl: '' }))}
                                        >
                                            <Ionicons name="trash-outline" size={20} color="#FF4444" />
                                            <Text style={styles.removeImageText}>Xóa ảnh</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ) : (
                                <TouchableOpacity
                                    style={styles.pickImageBtn}
                                    onPress={pickRecipeImage}
                                >
                                    <Ionicons name="image-outline" size={40} color={COLORS.darkGray} />
                                    <Text style={styles.pickImageText}>Chọn ảnh từ thư viện</Text>
                                </TouchableOpacity>
                            )}
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Người tạo</Text>
                            <TextInput
                                style={styles.formInput}
                                value={recipeFormData.createdBy}
                                onChangeText={(text) => setRecipeFormData(prev => ({ ...prev, createdBy: text }))}
                                placeholder="Tên của bạn"
                                placeholderTextColor={COLORS.darkGray}
                            />
                        </View>

                        <View style={styles.formGroup}>
                            <View style={styles.ingredientsHeader}>
                                <Text style={styles.formLabel}>Nguyên liệu</Text>
                                <TouchableOpacity onPress={addIngredient} style={styles.addIngredientBtn}>
                                    <Ionicons name="add-circle" size={24} color={COLORS.primary} />
                                </TouchableOpacity>
                            </View>
                            {recipeFormData.ingredients.map((ing, index) => (
                                <View key={index} style={styles.ingredientInputRow}>
                                    <TextInput
                                        style={[styles.formInput, styles.ingredientNameInput]}
                                        value={ing.name}
                                        onChangeText={(text) => updateIngredient(index, 'name', text)}
                                        placeholder="Tên nguyên liệu"
                                        placeholderTextColor={COLORS.darkGray}
                                    />
                                    <TextInput
                                        style={[styles.formInput, styles.ingredientQtyInput]}
                                        value={ing.quantity}
                                        onChangeText={(text) => updateIngredient(index, 'quantity', text)}
                                        placeholder="Số lượng"
                                        placeholderTextColor={COLORS.darkGray}
                                    />
                                    {recipeFormData.ingredients.length > 1 && (
                                        <TouchableOpacity onPress={() => removeIngredient(index)}>
                                            <Ionicons name="close-circle" size={24} color="#FF4444" />
                                        </TouchableOpacity>
                                    )}
                                </View>
                            ))}
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );

    // Food Detail Modal
    const renderFoodDetailModal = () => (
        <Modal
            visible={showFoodDetailModal}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowFoodDetailModal(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.recipeDetailModalContent}>
                    <TouchableOpacity
                        style={styles.modalCloseButton}
                        onPress={() => setShowFoodDetailModal(false)}
                    >
                        <Ionicons name="close" size={24} color={COLORS.black} />
                    </TouchableOpacity>

                    {foodDetailLoading ? (
                        <View style={styles.loadingContainer}>
                            <ActivityIndicator size="large" color={COLORS.primary} />
                            <Text style={styles.loadingText}>Đang tải...</Text>
                        </View>
                    ) : selectedFood ? (
                        <ScrollView showsVerticalScrollIndicator={false}>
                            {selectedFood.imageUrl && (
                                <Image
                                    source={{ uri: selectedFood.imageUrl }}
                                    style={styles.recipeImage}
                                    resizeMode="cover"
                                />
                            )}
                            <Text style={styles.recipeDetailName}>{selectedFood.name}</Text>

                            <View style={styles.foodMetaRow}>
                                <View style={styles.foodMetaItem}>
                                    <Ionicons name="pricetag-outline" size={16} color={COLORS.primary} />
                                    <Text style={styles.foodMetaText}>{selectedFood.categoryName}</Text>
                                </View>
                                <View style={styles.foodMetaItem}>
                                    <Ionicons name="cube-outline" size={16} color={COLORS.primary} />
                                    <Text style={styles.foodMetaText}>{selectedFood.unitName}</Text>
                                </View>
                            </View>

                            <View style={styles.detailActions}>
                                <TouchableOpacity
                                    style={[styles.detailButton, styles.editButton]}
                                    onPress={handleEditFood}
                                >
                                    <Ionicons name="create-outline" size={20} color={COLORS.primary} />
                                    <Text style={styles.editButtonText}>Chỉnh sửa</Text>
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.detailButton, styles.deleteButton]}
                                    onPress={handleDeleteFood}
                                >
                                    <Ionicons name="trash-outline" size={20} color="#FF4444" />
                                    <Text style={styles.deleteButtonText}>Xóa</Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    ) : null}
                </View>
            </View>
        </Modal>
    );

    // Food Form Modal
    const renderFoodFormModal = () => (
        <Modal
            visible={showFoodFormModal}
            transparent={true}
            animationType="slide"
            onRequestClose={() => setShowFoodFormModal(false)}
        >
            <View style={styles.modalOverlay}>
                <View style={styles.addModalContent}>
                    <View style={styles.addModalHeader}>
                        <TouchableOpacity onPress={() => setShowFoodFormModal(false)}>
                            <Ionicons name="close" size={24} color={COLORS.black} />
                        </TouchableOpacity>
                        <Text style={styles.addModalTitle}>
                            {isEditingFood ? 'Cập nhật thực phẩm' : 'Thêm thực phẩm'}
                        </Text>
                        <TouchableOpacity onPress={handleSaveFood} disabled={foodLoading}>
                            {foodLoading ? (
                                <ActivityIndicator size="small" color={COLORS.primary} />
                            ) : (
                                <Text style={styles.saveButtonText}>Lưu</Text>
                            )}
                        </TouchableOpacity>
                    </View>

                    <ScrollView
                        style={styles.addModalBody}
                        showsVerticalScrollIndicator={false}
                        keyboardShouldPersistTaps="handled"
                    >
                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Tên thực phẩm *</Text>
                            <TextInput
                                style={styles.formInput}
                                value={foodFormData.name}
                                onChangeText={(text) => setFoodFormData(prev => ({ ...prev, name: text }))}
                                placeholder="VD: Cà chua"
                                placeholderTextColor={COLORS.darkGray}
                            />
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Loại thực phẩm</Text>
                            <ScrollView
                                horizontal
                                showsHorizontalScrollIndicator={false}
                                contentContainerStyle={styles.categorySelector}
                            >
                                {categories.map((cat) => (
                                    <TouchableOpacity
                                        key={cat.id}
                                        style={[
                                            styles.categoryOption,
                                            foodFormData.categoryId === cat.id && styles.categoryOptionSelected,
                                        ]}
                                        onPress={() => setFoodFormData(prev => ({ ...prev, categoryId: cat.id }))}
                                    >
                                        <Text style={styles.categoryIcon}>{cat.icon}</Text>
                                        <Text
                                            style={[
                                                styles.categoryOptionText,
                                                foodFormData.categoryId === cat.id && styles.categoryOptionTextSelected,
                                            ]}
                                        >
                                            {cat.name}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </ScrollView>
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Đơn vị đo</Text>
                            <View style={styles.unitGrid}>
                                {units.map((unit) => (
                                    <TouchableOpacity
                                        key={unit.id}
                                        style={[
                                            styles.unitOption,
                                            foodFormData.unitId === unit.id && styles.unitOptionSelected,
                                        ]}
                                        onPress={() => setFoodFormData(prev => ({ ...prev, unitId: unit.id }))}
                                    >
                                        <Text
                                            style={[
                                                styles.unitOptionText,
                                                foodFormData.unitId === unit.id && styles.unitOptionTextSelected,
                                            ]}
                                        >
                                            {unit.name}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        <View style={styles.formGroup}>
                            <Text style={styles.formLabel}>Ảnh thực phẩm</Text>

                            {foodFormData.imageUrl ? (
                                <View style={styles.imagePickerContainer}>
                                    <Image
                                        source={{ uri: foodFormData.imageUrl }}
                                        style={styles.imagePreview}
                                        resizeMode="cover"
                                    />
                                    <View style={styles.imageActions}>
                                        <TouchableOpacity
                                            style={styles.changeImageBtn}
                                            onPress={pickFoodImage}
                                        >
                                            <Ionicons name="camera-outline" size={20} color={COLORS.primary} />
                                            <Text style={styles.changeImageText}>Đổi ảnh</Text>
                                        </TouchableOpacity>
                                        <TouchableOpacity
                                            style={styles.removeImageBtn}
                                            onPress={() => setFoodFormData(prev => ({ ...prev, imageUrl: '' }))}
                                        >
                                            <Ionicons name="trash-outline" size={20} color="#FF4444" />
                                            <Text style={styles.removeImageText}>Xóa ảnh</Text>
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            ) : (
                                <TouchableOpacity
                                    style={styles.pickImageBtn}
                                    onPress={pickFoodImage}
                                >
                                    <Ionicons name="image-outline" size={40} color={COLORS.darkGray} />
                                    <Text style={styles.pickImageText}>Chọn ảnh từ thư viện</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Text style={styles.greeting}>Xin chào,</Text>
                        <Text style={styles.username}>Người dùng</Text>
                    </View>
                    <View style={{ flexDirection: 'row', gap: 15 }}>
                        <TouchableOpacity onPress={() => navigation.navigate('Admin')}>
                            <Ionicons name="settings-outline" size={24} color={COLORS.black} />
                        </TouchableOpacity>
                        <TouchableOpacity onPress={() => navigation.navigate('Profile')}>
                            <Image
                                source={{ uri: 'https://i.pravatar.cc/100' }}
                                style={styles.avatar}
                            />
                        </TouchableOpacity>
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

                {/* Recipe Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Công thức nấu ăn</Text>
                    <TouchableOpacity onPress={handleAddRecipe}>
                        <Ionicons name="add-circle" size={28} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>

                {recipeLoading && recipes.length === 0 ? (
                    <View style={styles.recipeLoadingContainer}>
                        <ActivityIndicator size="small" color={COLORS.primary} />
                    </View>
                ) : (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.recipeList}
                    >
                        {recipes.map((recipe) => (
                            <TouchableOpacity
                                key={recipe.id}
                                style={styles.recipeCard}
                                onPress={() => handleViewRecipeDetail(recipe)}
                            >
                                {recipe.imageUrl ? (
                                    <Image
                                        source={{ uri: recipe.imageUrl }}
                                        style={styles.recipeCardImage}
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <View style={styles.recipeCardImagePlaceholder}>
                                        <Ionicons name="book-outline" size={32} color={COLORS.lightGray} />
                                    </View>
                                )}
                                <Text style={styles.recipeCardName} numberOfLines={2}>
                                    {recipe.name}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                )}

                {/* Food Management Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Quản lý thực phẩm</Text>
                    <TouchableOpacity onPress={handleAddFood}>
                        <Ionicons name="add-circle" size={28} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>

                {foodLoading && foods.length === 0 ? (
                    <View style={styles.recipeLoadingContainer}>
                        <ActivityIndicator size="small" color={COLORS.primary} />
                    </View>
                ) : (
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.recipeList}
                    >
                        {foods.map((food) => (
                            <TouchableOpacity
                                key={food.id}
                                style={styles.foodCard}
                                onPress={() => handleViewFoodDetail(food)}
                            >
                                {food.imageUrl ? (
                                    <Image
                                        source={{ uri: food.imageUrl }}
                                        style={styles.foodCardImage}
                                        resizeMode="cover"
                                    />
                                ) : (
                                    <View style={styles.foodCardImagePlaceholder}>
                                        <Ionicons name="nutrition-outline" size={32} color={COLORS.lightGray} />
                                    </View>
                                )}
                                <Text style={styles.foodCardName} numberOfLines={1}>
                                    {food.name}
                                </Text>
                                <Text style={styles.foodCardCategory} numberOfLines={1}>
                                    {food.categoryName}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                )}

                {/* Meal Plan Section */}
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>Kế hoạch bữa ăn</Text>
                    <TouchableOpacity onPress={handleAddMealPlan}>
                        <Ionicons name="add-circle" size={28} color={COLORS.primary} />
                    </TouchableOpacity>
                </View>

                {/* Date Selector */}
                <ScrollView
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    contentContainerStyle={styles.dateSelector}
                >
                    {getDateOptions().map((date) => (
                        <TouchableOpacity
                            key={date.value}
                            style={[
                                styles.dateOption,
                                selectedDate === date.value && styles.dateOptionSelected,
                            ]}
                            onPress={() => setSelectedDate(date.value)}
                        >
                            <Text
                                style={[
                                    styles.dateOptionText,
                                    selectedDate === date.value && styles.dateOptionTextSelected,
                                ]}
                            >
                                {date.label}
                            </Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Meal Plans List */}
                <View style={styles.mealPlansList}>
                    {filteredMealPlans.length > 0 ? (
                        filteredMealPlans
                            .sort((a, b) => a.scheduledTime.localeCompare(b.scheduledTime))
                            .map(renderMealPlanItem)
                    ) : (
                        <View style={styles.emptyMealPlans}>
                            <Ionicons name="restaurant-outline" size={48} color={COLORS.lightGray} />
                            <Text style={styles.emptyMealPlansText}>
                                Chưa có kế hoạch bữa ăn
                            </Text>
                            <TouchableOpacity
                                style={styles.addMealPlanButton}
                                onPress={handleAddMealPlan}
                            >
                                <Ionicons name="add" size={20} color={COLORS.white} />
                                <Text style={styles.addMealPlanButtonText}>Thêm bữa ăn</Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Modals */}
            {renderDetailModal()}
            {renderAddEditModal()}
            {renderRecipeDetailModal()}
            {renderRecipeFormModal()}
            {renderFoodDetailModal()}
            {renderFoodFormModal()}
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

    // Date Selector
    dateSelector: {
        paddingHorizontal: SPACING.m,
        paddingBottom: SPACING.s,
    },
    dateOption: {
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 20,
        backgroundColor: COLORS.white,
        marginRight: SPACING.s,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    dateOptionSelected: {
        backgroundColor: COLORS.primary,
    },
    dateOptionText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        fontWeight: '500',
    },
    dateOptionTextSelected: {
        color: COLORS.white,
    },

    // Modal Date Selector
    modalDateSelector: {
        paddingVertical: SPACING.xs,
    },
    modalDateOption: {
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 20,
        backgroundColor: COLORS.gray,
        marginRight: SPACING.s,
    },
    modalDateOptionSelected: {
        backgroundColor: COLORS.primary,
    },
    modalDateOptionText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        fontWeight: '500',
    },
    modalDateOptionTextSelected: {
        color: COLORS.white,
    },

    // Meal Plan Cards
    mealPlansList: {
        paddingHorizontal: SPACING.m,
    },
    mealPlanCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.white,
        borderRadius: 16,
        padding: SPACING.m,
        marginBottom: SPACING.s,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 2,
    },
    mealIconContainer: {
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.m,
    },
    mealPlanInfo: {
        flex: 1,
    },
    mealPlanHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: SPACING.xs,
    },
    mealPlanName: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.s,
        paddingVertical: 2,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 10,
        fontWeight: '600',
        marginLeft: 4,
    },
    mealPlanTime: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginBottom: 2,
    },
    mealPlanFoods: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginBottom: 2,
    },
    mealPlanCreator: {
        fontSize: 11,
        color: COLORS.darkGray,
    },
    completeButton: {
        padding: SPACING.xs,
    },

    // Empty State
    emptyMealPlans: {
        alignItems: 'center',
        paddingVertical: SPACING.xl,
        backgroundColor: COLORS.white,
        borderRadius: 16,
        marginBottom: SPACING.m,
    },
    emptyMealPlansText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
        marginTop: SPACING.s,
        marginBottom: SPACING.m,
    },
    addMealPlanButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 20,
    },
    addMealPlanButtonText: {
        color: COLORS.white,
        fontSize: FONT_SIZE.small,
        fontWeight: '600',
        marginLeft: SPACING.xs,
    },

    // Modals
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    detailModalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: SPACING.l,
        paddingTop: SPACING.xl,
        maxHeight: '80%',
    },
    modalCloseButton: {
        position: 'absolute',
        top: SPACING.m,
        right: SPACING.m,
        zIndex: 10,
    },
    detailIconLarge: {
        width: 80,
        height: 80,
        borderRadius: 40,
        justifyContent: 'center',
        alignItems: 'center',
        alignSelf: 'center',
        marginBottom: SPACING.m,
    },
    detailTitle: {
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        color: COLORS.black,
        textAlign: 'center',
        marginBottom: SPACING.s,
    },
    detailStatusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.xs,
        borderRadius: 20,
        alignSelf: 'center',
        marginBottom: SPACING.l,
    },
    detailStatusText: {
        fontSize: FONT_SIZE.small,
        fontWeight: '600',
        marginLeft: SPACING.xs,
    },
    detailSection: {
        marginBottom: SPACING.m,
    },
    detailLabel: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginBottom: SPACING.xs,
    },
    detailValue: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        fontWeight: '500',
    },
    foodTagsContainer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    foodTag: {
        backgroundColor: `${COLORS.primary}15`,
        paddingHorizontal: SPACING.s,
        paddingVertical: SPACING.xs,
        borderRadius: 12,
        marginRight: SPACING.xs,
        marginBottom: SPACING.xs,
    },
    foodTagText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.primary,
        fontWeight: '500',
    },
    detailActions: {
        flexDirection: 'row',
        marginTop: SPACING.m,
    },
    detailButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: SPACING.m,
        borderRadius: 12,
        marginHorizontal: SPACING.xs,
    },
    editButton: {
        backgroundColor: `${COLORS.primary}15`,
    },
    editButtonText: {
        color: COLORS.primary,
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        marginLeft: SPACING.xs,
    },
    deleteButton: {
        backgroundColor: '#FF444415',
    },
    deleteButtonText: {
        color: '#FF4444',
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        marginLeft: SPACING.xs,
    },

    // Add/Edit Modal
    addModalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        maxHeight: '90%',
    },
    addModalHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: SPACING.m,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gray,
    },
    addModalTitle: {
        fontSize: FONT_SIZE.large,
        fontWeight: 'bold',
        color: COLORS.black,
    },
    saveButtonText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.primary,
        fontWeight: '600',
    },
    addModalBody: {
        padding: SPACING.m,
    },
    formGroup: {
        marginBottom: SPACING.l,
    },
    formLabel: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
        marginBottom: SPACING.s,
    },

    // Meal Type Selector
    mealTypeSelector: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    mealTypeOption: {
        flex: 1,
        alignItems: 'center',
        padding: SPACING.m,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: COLORS.gray,
        marginHorizontal: SPACING.xs,
    },
    mealTypeIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    mealTypeLabel: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        marginBottom: SPACING.xs,
    },
    mealTypeTime: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },

    // Food Selection
    foodGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
    },
    foodOption: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.gray,
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 20,
        marginRight: SPACING.s,
        marginBottom: SPACING.s,
    },
    foodOptionSelected: {
        backgroundColor: `${COLORS.primary}15`,
        borderWidth: 1,
        borderColor: COLORS.primary,
    },
    foodOptionText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginRight: SPACING.xs,
    },
    foodOptionTextSelected: {
        color: COLORS.primary,
        fontWeight: '500',
    },

    // Selected Summary
    selectedSummary: {
        backgroundColor: `${COLORS.primary}10`,
        padding: SPACING.m,
        borderRadius: 12,
        marginBottom: SPACING.l,
    },
    selectedSummaryTitle: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.primary,
        fontWeight: '600',
        textAlign: 'center',
    },

    // Recipe Styles
    recipeLoadingContainer: {
        paddingVertical: SPACING.xl,
        alignItems: 'center',
    },
    recipeList: {
        paddingHorizontal: SPACING.m,
        paddingBottom: SPACING.s,
    },
    recipeCard: {
        width: 140,
        backgroundColor: COLORS.white,
        borderRadius: 16,
        marginRight: SPACING.m,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 3,
        overflow: 'hidden',
    },
    recipeCardImage: {
        width: '100%',
        height: 100,
    },
    recipeCardImagePlaceholder: {
        width: '100%',
        height: 100,
        backgroundColor: COLORS.gray,
        justifyContent: 'center',
        alignItems: 'center',
    },
    recipeCardName: {
        fontSize: FONT_SIZE.small,
        fontWeight: '600',
        color: COLORS.black,
        padding: SPACING.s,
        textAlign: 'center',
    },

    // Recipe Detail Modal
    recipeDetailModalContent: {
        backgroundColor: COLORS.white,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: SPACING.l,
        paddingTop: SPACING.xl,
        maxHeight: '90%',
    },
    loadingContainer: {
        paddingVertical: SPACING.xl * 2,
        alignItems: 'center',
    },
    loadingText: {
        marginTop: SPACING.m,
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
    },
    recipeImage: {
        width: '100%',
        height: 200,
        borderRadius: 16,
        marginBottom: SPACING.m,
    },
    recipeDetailName: {
        fontSize: FONT_SIZE.xlarge,
        fontWeight: 'bold',
        color: COLORS.black,
        marginBottom: SPACING.s,
    },
    recipeCreatorRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.m,
    },
    recipeCreator: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
        marginLeft: SPACING.xs,
    },
    recipeDetailLabel: {
        fontSize: FONT_SIZE.medium,
        fontWeight: '600',
        color: COLORS.black,
        marginTop: SPACING.m,
        marginBottom: SPACING.s,
    },
    recipeDescription: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
        lineHeight: 22,
    },
    ingredientsList: {
        backgroundColor: COLORS.gray,
        borderRadius: 12,
        padding: SPACING.m,
    },
    ingredientItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: SPACING.xs,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.lightGray,
    },
    ingredientName: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.black,
        flex: 1,
    },
    ingredientQuantity: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.primary,
        fontWeight: '600',
    },

    // Recipe Form
    textArea: {
        height: 100,
        textAlignVertical: 'top',
        paddingTop: SPACING.m,
    },
    ingredientsHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    addIngredientBtn: {
        padding: SPACING.xs,
    },
    ingredientInputRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: SPACING.s,
    },
    ingredientNameInput: {
        flex: 2,
        marginRight: SPACING.s,
        marginBottom: 0,
    },
    ingredientQtyInput: {
        flex: 1,
        marginRight: SPACING.s,
        marginBottom: 0,
    },

    // Food Management Styles
    foodCard: {
        width: 120,
        marginRight: SPACING.m,
        backgroundColor: COLORS.white,
        borderRadius: 12,
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    foodCardImage: {
        width: 120,
        height: 80,
    },
    foodCardImagePlaceholder: {
        width: 120,
        height: 80,
        backgroundColor: COLORS.gray,
        justifyContent: 'center',
        alignItems: 'center',
    },
    foodCardName: {
        fontSize: FONT_SIZE.small,
        fontWeight: '600',
        color: COLORS.black,
        paddingHorizontal: SPACING.s,
        paddingTop: SPACING.s,
    },
    foodCardCategory: {
        fontSize: FONT_SIZE.xs || 11,
        color: COLORS.darkGray,
        paddingHorizontal: SPACING.s,
        paddingBottom: SPACING.s,
    },
    foodMetaRow: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: SPACING.l,
        marginTop: SPACING.m,
        marginBottom: SPACING.m,
    },
    foodMetaItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.primary + '15',
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 20,
    },
    foodMetaText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.primary,
        marginLeft: SPACING.xs,
        fontWeight: '500',
    },
    categorySelector: {
        paddingVertical: SPACING.xs,
    },
    categoryOption: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        marginRight: SPACING.s,
        borderRadius: 20,
        backgroundColor: COLORS.gray,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
    },
    categoryOptionSelected: {
        backgroundColor: COLORS.primary + '20',
        borderColor: COLORS.primary,
    },
    categoryIcon: {
        fontSize: 18,
        marginRight: SPACING.xs,
    },
    categoryOptionText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
    categoryOptionTextSelected: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    unitGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.s,
    },
    unitOption: {
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 20,
        backgroundColor: COLORS.gray,
        borderWidth: 1,
        borderColor: COLORS.lightGray,
    },
    unitOptionSelected: {
        backgroundColor: COLORS.primary + '20',
        borderColor: COLORS.primary,
    },
    unitOptionText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.darkGray,
    },
    unitOptionTextSelected: {
        color: COLORS.primary,
        fontWeight: '600',
    },
    imagePreview: {
        width: '100%',
        height: 200,
        borderRadius: 12,
    },
    imagePickerContainer: {
        marginTop: SPACING.s,
    },
    imageActions: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: SPACING.m,
        marginTop: SPACING.m,
    },
    changeImageBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 20,
        backgroundColor: COLORS.primary + '15',
    },
    changeImageText: {
        fontSize: FONT_SIZE.small,
        color: COLORS.primary,
        marginLeft: SPACING.xs,
        fontWeight: '500',
    },
    removeImageBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.m,
        paddingVertical: SPACING.s,
        borderRadius: 20,
        backgroundColor: '#FF444415',
    },
    removeImageText: {
        fontSize: FONT_SIZE.small,
        color: '#FF4444',
        marginLeft: SPACING.xs,
        fontWeight: '500',
    },
    pickImageBtn: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.xl,
        borderRadius: 12,
        borderWidth: 2,
        borderStyle: 'dashed',
        borderColor: COLORS.lightGray,
        backgroundColor: COLORS.gray,
        marginTop: SPACING.s,
    },
    pickImageText: {
        fontSize: FONT_SIZE.medium,
        color: COLORS.darkGray,
        marginTop: SPACING.s,
    },
});

export default HomeScreen;
