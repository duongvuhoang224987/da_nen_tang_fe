/**
 * Food API Service
 * Mock API implementation - ready to connect to real backend
 * 
 * To connect to real backend:
 * 1. Set BASE_URL to your backend URL
 * 2. Set USE_MOCK_API to false
 */

const BASE_URL = 'https://your-backend-api.com/api';
const USE_MOCK_API = true;

// Mock data for food categories
let MOCK_CATEGORIES = [
    { id: '1', name: 'Rau củ', icon: '🥬' },
    { id: '2', name: 'Thịt', icon: '🥩' },
    { id: '3', name: 'Hải sản', icon: '🦐' },
    { id: '4', name: 'Trái cây', icon: '🍎' },
    { id: '5', name: 'Sữa & Trứng', icon: '🥛' },
    { id: '6', name: 'Gia vị', icon: '🧂' },
    { id: '7', name: 'Đồ khô', icon: '🍚' },
    { id: '8', name: 'Đồ uống', icon: '🧃' },
];

// Mock data for units
let MOCK_UNITS = [
    { id: '1', name: 'kg', fullName: 'Kilogram' },
    { id: '2', name: 'g', fullName: 'Gram' },
    { id: '3', name: 'lít', fullName: 'Lít' },
    { id: '4', name: 'ml', fullName: 'Mililít' },
    { id: '5', name: 'quả', fullName: 'Quả' },
    { id: '6', name: 'cái', fullName: 'Cái' },
    { id: '7', name: 'bó', fullName: 'Bó' },
    { id: '8', name: 'gói', fullName: 'Gói' },
    { id: '9', name: 'hộp', fullName: 'Hộp' },
    { id: '10', name: 'chai', fullName: 'Chai' },
];

// Mock data for foods
let MOCK_FOODS = [
    {
        id: '1',
        name: 'Cà chua',
        categoryId: '1',
        categoryName: 'Rau củ',
        unitId: '1',
        unitName: 'kg',
        imageUrl: 'https://images.unsplash.com/photo-1546470427-e26264be0b11?w=400',
        createdAt: new Date().toISOString(),
    },
    {
        id: '2',
        name: 'Thịt ba chỉ',
        categoryId: '2',
        categoryName: 'Thịt',
        unitId: '1',
        unitName: 'kg',
        imageUrl: 'https://images.unsplash.com/photo-1603048297172-c92544798d5a?w=400',
        createdAt: new Date().toISOString(),
    },
    {
        id: '3',
        name: 'Tôm sú',
        categoryId: '3',
        categoryName: 'Hải sản',
        unitId: '1',
        unitName: 'kg',
        imageUrl: 'https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=400',
        createdAt: new Date().toISOString(),
    },
    {
        id: '4',
        name: 'Táo Fuji',
        categoryId: '4',
        categoryName: 'Trái cây',
        unitId: '1',
        unitName: 'kg',
        imageUrl: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400',
        createdAt: new Date().toISOString(),
    },
    {
        id: '5',
        name: 'Sữa tươi TH',
        categoryId: '5',
        categoryName: 'Sữa & Trứng',
        unitId: '10',
        unitName: 'chai',
        imageUrl: 'https://images.unsplash.com/photo-1563636619-e9143da7973b?w=400',
        createdAt: new Date().toISOString(),
    },
    {
        id: '6',
        name: 'Nước mắm',
        categoryId: '6',
        categoryName: 'Gia vị',
        unitId: '10',
        unitName: 'chai',
        imageUrl: 'https://images.unsplash.com/photo-1472476443507-c7a5948772fc?w=400',
        createdAt: new Date().toISOString(),
    },
];

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch all food categories
 */
export const fetchCategories = async () => {
    if (USE_MOCK_API) {
        await delay(200);
        return MOCK_CATEGORIES;
    }

    const response = await fetch(`${BASE_URL}/categories`);
    if (!response.ok) throw new Error('Failed to fetch categories');
    return response.json();
};

/**
 * Fetch all units
 */
export const fetchUnits = async () => {
    if (USE_MOCK_API) {
        await delay(200);
        return MOCK_UNITS;
    }

    const response = await fetch(`${BASE_URL}/units`);
    if (!response.ok) throw new Error('Failed to fetch units');
    return response.json();
};

// ==================== CATEGORY CRUD ====================

/**
 * Create a new category
 */
export const createCategory = async (data) => {
    if (USE_MOCK_API) {
        await delay(300);
        const newCategory = {
            id: Date.now().toString(),
            name: data.name,
            icon: data.icon || '📦',
        };
        MOCK_CATEGORIES.push(newCategory);
        return newCategory;
    }

    const response = await fetch(`${BASE_URL}/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create category');
    return response.json();
};

/**
 * Update a category
 */
export const updateCategory = async (id, data) => {
    if (USE_MOCK_API) {
        await delay(300);
        const index = MOCK_CATEGORIES.findIndex(c => c.id === id);
        if (index === -1) throw new Error('Category not found');

        MOCK_CATEGORIES[index] = {
            ...MOCK_CATEGORIES[index],
            name: data.name,
            icon: data.icon || MOCK_CATEGORIES[index].icon,
        };
        return MOCK_CATEGORIES[index];
    }

    const response = await fetch(`${BASE_URL}/categories/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update category');
    return response.json();
};

/**
 * Delete a category
 */
export const deleteCategory = async (id) => {
    if (USE_MOCK_API) {
        await delay(300);
        const index = MOCK_CATEGORIES.findIndex(c => c.id === id);
        if (index === -1) throw new Error('Category not found');
        MOCK_CATEGORIES.splice(index, 1);
        return true;
    }

    const response = await fetch(`${BASE_URL}/categories/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete category');
    return true;
};

// ==================== UNIT CRUD ====================

/**
 * Create a new unit
 */
export const createUnit = async (data) => {
    if (USE_MOCK_API) {
        await delay(300);
        const newUnit = {
            id: Date.now().toString(),
            name: data.name,
            fullName: data.fullName || data.name,
        };
        MOCK_UNITS.push(newUnit);
        return newUnit;
    }

    const response = await fetch(`${BASE_URL}/units`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create unit');
    return response.json();
};

/**
 * Update a unit
 */
export const updateUnit = async (id, data) => {
    if (USE_MOCK_API) {
        await delay(300);
        const index = MOCK_UNITS.findIndex(u => u.id === id);
        if (index === -1) throw new Error('Unit not found');

        MOCK_UNITS[index] = {
            ...MOCK_UNITS[index],
            name: data.name,
            fullName: data.fullName || MOCK_UNITS[index].fullName,
        };
        return MOCK_UNITS[index];
    }

    const response = await fetch(`${BASE_URL}/units/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update unit');
    return response.json();
};

/**
 * Delete a unit
 */
export const deleteUnit = async (id) => {
    if (USE_MOCK_API) {
        await delay(300);
        const index = MOCK_UNITS.findIndex(u => u.id === id);
        if (index === -1) throw new Error('Unit not found');
        MOCK_UNITS.splice(index, 1);
        return true;
    }

    const response = await fetch(`${BASE_URL}/units/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete unit');
    return true;
};

/**
 * Fetch all foods
 */
export const fetchFoods = async () => {
    if (USE_MOCK_API) {
        await delay(300);
        return MOCK_FOODS.map(({ id, name, categoryName, unitName, imageUrl }) => ({
            id, name, categoryName, unitName, imageUrl
        }));
    }

    const response = await fetch(`${BASE_URL}/foods`);
    if (!response.ok) throw new Error('Failed to fetch foods');
    return response.json();
};

/**
 * Fetch food by ID
 */
export const fetchFoodById = async (id) => {
    if (USE_MOCK_API) {
        await delay(300);
        const food = MOCK_FOODS.find(f => f.id === id);
        if (!food) throw new Error('Food not found');
        return food;
    }

    const response = await fetch(`${BASE_URL}/foods/${id}`);
    if (!response.ok) throw new Error('Failed to fetch food');
    return response.json();
};

/**
 * Create a new food
 */
export const createFood = async (data) => {
    if (USE_MOCK_API) {
        await delay(400);
        const category = MOCK_CATEGORIES.find(c => c.id === data.categoryId);
        const unit = MOCK_UNITS.find(u => u.id === data.unitId);

        const newFood = {
            id: Date.now().toString(),
            name: data.name,
            categoryId: data.categoryId,
            categoryName: category?.name || '',
            unitId: data.unitId,
            unitName: unit?.name || '',
            imageUrl: data.imageUrl || '',
            createdAt: new Date().toISOString(),
        };
        MOCK_FOODS.push(newFood);
        return newFood;
    }

    const response = await fetch(`${BASE_URL}/foods`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create food');
    return response.json();
};

/**
 * Update a food
 */
export const updateFood = async (id, data) => {
    if (USE_MOCK_API) {
        await delay(400);
        const index = MOCK_FOODS.findIndex(f => f.id === id);
        if (index === -1) throw new Error('Food not found');

        const category = MOCK_CATEGORIES.find(c => c.id === data.categoryId);
        const unit = MOCK_UNITS.find(u => u.id === data.unitId);

        MOCK_FOODS[index] = {
            ...MOCK_FOODS[index],
            name: data.name,
            categoryId: data.categoryId,
            categoryName: category?.name || MOCK_FOODS[index].categoryName,
            unitId: data.unitId,
            unitName: unit?.name || MOCK_FOODS[index].unitName,
            imageUrl: data.imageUrl || MOCK_FOODS[index].imageUrl,
        };
        return MOCK_FOODS[index];
    }

    const response = await fetch(`${BASE_URL}/foods/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update food');
    return response.json();
};

/**
 * Delete a food
 */
export const deleteFood = async (id) => {
    if (USE_MOCK_API) {
        await delay(300);
        const index = MOCK_FOODS.findIndex(f => f.id === id);
        if (index === -1) throw new Error('Food not found');
        MOCK_FOODS.splice(index, 1);
        return true;
    }

    const response = await fetch(`${BASE_URL}/foods/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete food');
    return true;
};

/**
 * Upload image (mock - in real app would upload to cloud storage)
 * For now, just returns the URI as-is
 */
export const uploadImage = async (imageUri) => {
    if (USE_MOCK_API) {
        await delay(500);
        // In mock mode, just return the URI
        return imageUri;
    }

    // In real implementation, would upload to cloud storage
    const formData = new FormData();
    formData.append('image', {
        uri: imageUri,
        type: 'image/jpeg',
        name: 'food_image.jpg',
    });

    const response = await fetch(`${BASE_URL}/upload`, {
        method: 'POST',
        body: formData,
    });
    if (!response.ok) throw new Error('Failed to upload image');
    const result = await response.json();
    return result.url;
};
