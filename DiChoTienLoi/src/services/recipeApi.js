/**
 * Recipe API Service
 * Mock API implementation - ready to connect to real backend
 * 
 * To connect to real backend:
 * 1. Set BASE_URL to your backend URL
 * 2. Set USE_MOCK_API to false
 */

const BASE_URL = 'https://your-backend-api.com/api';
const USE_MOCK_API = true;

// Mock data for recipes
let MOCK_RECIPES = [
    {
        id: '1',
        name: 'Phở Bò Hà Nội',
        description: 'Phở bò truyền thống Hà Nội với nước dùng đậm đà từ xương bò hầm 8 tiếng. Thịt bò tái mềm, bánh phở mỏng dai. Ăn kèm với rau thơm, giá đỗ và ớt tươi.',
        ingredients: [
            { name: 'Bánh phở', quantity: '200g' },
            { name: 'Thịt bò tái', quantity: '150g' },
            { name: 'Xương bò', quantity: '500g' },
            { name: 'Hành tây', quantity: '1 củ' },
            { name: 'Gừng', quantity: '50g' },
            { name: 'Quế', quantity: '1 thanh' },
            { name: 'Hoa hồi', quantity: '3 cánh' },
        ],
        createdBy: 'Nguyễn Văn A',
        imageUrl: 'https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800',
    },
    {
        id: '2',
        name: 'Bún Chả Hà Nội',
        description: 'Bún chả với thịt nướng than hoa thơm lừng, nước mắm pha chua ngọt vừa phải. Ăn kèm bún tươi, rau sống và nem rán giòn.',
        ingredients: [
            { name: 'Thịt ba chỉ', quantity: '300g' },
            { name: 'Thịt nạc vai', quantity: '200g' },
            { name: 'Bún tươi', quantity: '400g' },
            { name: 'Nước mắm', quantity: '100ml' },
            { name: 'Đường', quantity: '50g' },
            { name: 'Tỏi', quantity: '5 tép' },
        ],
        createdBy: 'Trần Thị B',
        imageUrl: 'https://images.unsplash.com/photo-1569058242567-93de6f36f8eb?w=800',
    },
    {
        id: '3',
        name: 'Gỏi Cuốn',
        description: 'Gỏi cuốn tươi mát với tôm, thịt heo, bún và rau sống cuốn trong bánh tráng. Chấm với nước mắm pha hoặc tương đậu phộng.',
        ingredients: [
            { name: 'Tôm sú', quantity: '200g' },
            { name: 'Thịt ba chỉ luộc', quantity: '150g' },
            { name: 'Bánh tráng', quantity: '10 cái' },
            { name: 'Bún', quantity: '200g' },
            { name: 'Rau sống', quantity: '100g' },
            { name: 'Húng quế', quantity: '50g' },
        ],
        createdBy: 'Lê Văn C',
        imageUrl: 'https://images.unsplash.com/photo-1562967916-eb82221dfb44?w=800',
    },
    {
        id: '4',
        name: 'Cơm Tấm Sườn Bì',
        description: 'Cơm tấm Sài Gòn đặc trưng với sườn nướng đậm đà, bì heo giòn, chả trứng mềm. Ăn kèm mỡ hành, dưa leo và nước mắm pha.',
        ingredients: [
            { name: 'Gạo tấm', quantity: '300g' },
            { name: 'Sườn heo', quantity: '400g' },
            { name: 'Bì heo', quantity: '100g' },
            { name: 'Trứng', quantity: '2 quả' },
            { name: 'Mỡ hành', quantity: '50ml' },
        ],
        createdBy: 'Phạm Thị D',
        imageUrl: 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=800',
    },
];

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch all recipes (basic info only)
 * @returns {Promise<Array>} List of recipes with id and name
 */
export const fetchRecipes = async () => {
    if (USE_MOCK_API) {
        await delay(300);
        return MOCK_RECIPES.map(({ id, name, imageUrl }) => ({ id, name, imageUrl }));
    }

    const response = await fetch(`${BASE_URL}/recipes`);
    if (!response.ok) throw new Error('Failed to fetch recipes');
    return response.json();
};

/**
 * Fetch recipe details by ID
 * @param {string} id - Recipe ID
 * @returns {Promise<Object>} Full recipe details
 */
export const fetchRecipeById = async (id) => {
    if (USE_MOCK_API) {
        await delay(500);
        const recipe = MOCK_RECIPES.find(r => r.id === id);
        if (!recipe) throw new Error('Recipe not found');
        return recipe;
    }

    const response = await fetch(`${BASE_URL}/recipes/${id}`);
    if (!response.ok) throw new Error('Failed to fetch recipe');
    return response.json();
};

/**
 * Create a new recipe
 * @param {Object} data - Recipe data
 * @returns {Promise<Object>} Created recipe
 */
export const createRecipe = async (data) => {
    if (USE_MOCK_API) {
        await delay(400);
        const newRecipe = {
            id: Date.now().toString(),
            ...data,
        };
        MOCK_RECIPES.push(newRecipe);
        return newRecipe;
    }

    const response = await fetch(`${BASE_URL}/recipes`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to create recipe');
    return response.json();
};

/**
 * Update an existing recipe
 * @param {string} id - Recipe ID
 * @param {Object} data - Updated recipe data
 * @returns {Promise<Object>} Updated recipe
 */
export const updateRecipe = async (id, data) => {
    if (USE_MOCK_API) {
        await delay(400);
        const index = MOCK_RECIPES.findIndex(r => r.id === id);
        if (index === -1) throw new Error('Recipe not found');
        MOCK_RECIPES[index] = { ...MOCK_RECIPES[index], ...data };
        return MOCK_RECIPES[index];
    }

    const response = await fetch(`${BASE_URL}/recipes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    });
    if (!response.ok) throw new Error('Failed to update recipe');
    return response.json();
};

/**
 * Delete a recipe
 * @param {string} id - Recipe ID
 * @returns {Promise<boolean>} Success status
 */
export const deleteRecipe = async (id) => {
    if (USE_MOCK_API) {
        await delay(300);
        const index = MOCK_RECIPES.findIndex(r => r.id === id);
        if (index === -1) throw new Error('Recipe not found');
        MOCK_RECIPES.splice(index, 1);
        return true;
    }

    const response = await fetch(`${BASE_URL}/recipes/${id}`, {
        method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete recipe');
    return true;
};
