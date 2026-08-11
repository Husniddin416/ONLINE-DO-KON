// ==========================================
// 1. TEKSHIRUV VA FOYDANUVCHINI ANIQLASH
// ==========================================

const savedUserData = localStorage.getItem('food_app_user');
let currentUser = null;

// Agar foydalanuvchi ma'lumoti bo'lmasa yoki yaroqsiz bo'lsa, login sahifasiga yo'naltiriladi
if (!savedUserData) {
    window.location.href = 'login.html';
} else {
    try {
        currentUser = JSON.parse(savedUserData);
        
        // Agar ob'ekt ichida ism yoki telefon bo'lmasa, qayta login'ga yuboramiz
        if (!currentUser || !currentUser.firstname) {
            window.location.href = 'login.html';
        }
    } catch (error) {
        // Ma'lumot buzilgan bo'lsa, uni o'chirib login'ga qaytaramiz
        localStorage.removeItem('food_app_user');
        window.location.href = 'login.html';
    }
}

// ==========================================
// 2. TAOMLAR VA ICHIMLIKLAR MA'LUMOTLARI
// ==========================================

const foods = [
    // --- MILLIY TAOMLAR ---
    { id: 1, name: "O'zbek Oshi", category: "milliy", price: 35000, img: "https://images.unsplash.com/photo-1633964913295-ceb43826e7c9?auto=format&fit=crop&w=400&q=80" },
    { id: 2, name: "Somsa (Go'shtli)", category: "milliy", price: 9000, img: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&w=400&q=80" },
    { id: 3, name: "Lula Shashlik", category: "milliy", price: 18000, img: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=400&q=80" },
    { id: 4, name: "Lag'mon", category: "milliy", price: 32000, img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&q=80" },
    { id: 5, name: "Manti", category: "milliy", price: 30000, img: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=400&q=80" },
    { id: 6, name: "Qozon Kabob", category: "milliy", price: 45000, img: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=400&q=80" },

    // --- FAST FOOD ---
    { id: 7, name: "Margarita Pitsa", category: "fastfood", price: 65000, img: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80" },
    { id: 8, name: "Double Burger", category: "fastfood", price: 32000, img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80" },
    { id: 9, name: "Lavash (Tovuqli)", category: "fastfood", price: 28000, img: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=400&q=80" },
    { id: 10, name: "Klub Sendvich", category: "fastfood", price: 26000, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=400&q=80" },
    { id: 11, name: "Fri Kartoshkasi", category: "fastfood", price: 15000, img: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=400&q=80" },
    { id: 12, name: "Naggetslar (8 dona)", category: "fastfood", price: 22000, img: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=400&q=80" },

    // --- ICHIMLIKLAR ---
    { id: 13, name: "Moxito (Klassik)", category: "drinks", price: 18000, img: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=400&q=80" },
    { id: 14, name: "Apelsin Sharbati", category: "drinks", price: 15000, img: "https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=400&q=80" },
    { id: 15, name: "Muzli Kofe (Iced Coffee)", category: "drinks", price: 20000, img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=400&q=80" },
    { id: 16, name: "Mavsumiy Limonad", category: "drinks", price: 16000, img: "https://images.unsplash.com/photo-1523371054106-bbf80586c38c?auto=format&fit=crop&w=400&q=80" },
    { id: 17, name: "Coca-Cola 1.5L", category: "drinks", price: 12000, img: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=400&q=80" },
    { id: 18, name: "Ko'k Choy (Chaynik)", category: "drinks", price: 5000, img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=400&q=80" }
];

let cart = [];

// DOM Elementlarini tanlab olish
const foodGrid = document.getElementById('food-grid');
const filterBtns = document.querySelectorAll('.filter-btn');
const cartIconBtn = document.getElementById('cart-icon-btn');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartModal = document.getElementById('cart-modal');
const cartItemsContainer = document.getElementById('cart-items');
const cartCountEl = document.getElementById('cart-count');
const cartTotalPriceEl = document.getElementById('cart-total-price');
const checkoutBtn = document.getElementById('checkout-btn');
const logoutBtn = document.getElementById('logout-btn');

// ==========================================
// 3. SAHIFA YUKLANGANDA BAJARILADIGAN ISHLAR
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Foydalanuvchi ismini chiqarish
    const userNameDisplay = document.getElementById('user-name-display');
    const userProfileEl = document.getElementById('user-profile');

    if (userNameDisplay && currentUser) {
        userNameDisplay.textContent = currentUser.firstname;
    }
    if (userProfileEl) {
        userProfileEl.style.display = 'flex';
    }

    // Taomlarni ekranga yuklash
    displayFoods(foods);
});

// CHIQISH (LOGOUT) FUNKSIYASI
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('food_app_user');
        window.location.href = 'login.html';
    });
}

// Taomlarni ekranga chiqaruvchi funksiya
function displayFoods(items) {
    if (!foodGrid) return;

    foodGrid.innerHTML = items.map(food => `
        <div class="food-card">
            <img src="${food.img}" alt="${food.name}">
            <div class="food-info">
                <h3>${food.name}</h3>
                <div class="food-bottom">
                    <span class="food-price">${food.price.toLocaleString()} so'm</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${food.id})">
                        <i class="fa-solid fa-plus"></i> Qo'shish
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Kategoriyalar bo'yicha saralash
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');

        const category = e.target.dataset.category;
        if (category === 'all') {
            displayFoods(foods);
        } else {
            const filteredFoods = foods.filter(item => item.category === category);
            displayFoods(filteredFoods);
        }
    });
});

// ==========================================
// 4. SAVAT (CART) AMALLARI
// ==========================================

// Savatga taom qo'shish
function addToCart(id) {
    const foodItem = foods.find(item => item.id === id);
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...foodItem, quantity: 1 });
    }

    updateCartUI();
}

// Savatdagi taom sonini o'zgartirish (+ / -)
function changeQuantity(id, change) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
    }
    updateCartUI();
}

// Savat interfeysini va hisob-kitobni yangilash
function updateCartUI() {
    const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountEl) cartCountEl.textContent = totalCount;

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p style="text-align: center; color: #888; padding: 20px 0;">Savatingiz bo\'sh</p>';
    } else {
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>${(item.price * item.quantity).toLocaleString()} so'm</p>
                </div>
                <div class="cart-item-controls">
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, -1)">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" onclick="changeQuantity(${item.id}, 1)">+</button>
                </div>
            </div>
        `).join('');
    }

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (cartTotalPriceEl) cartTotalPriceEl.textContent = `${totalPrice.toLocaleString()} so'm`;
}

// Savat oynasini ochish va yopish
if (cartIconBtn) {
    cartIconBtn.addEventListener('click', () => cartModal.classList.add('active'));
}
if (closeCartBtn) {
    closeCartBtn.addEventListener('click', () => cartModal.classList.remove('active'));
}

// Buyurtma berish tugmasi
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert("Savatingiz bo'sh! Iltimos, biror taom tanlang.");
        } else {
            const phone = currentUser.phone ? currentUser.phone : '';
            alert(`Rahmat ${currentUser.firstname}! Buyurtmangiz qabul qilindi.${phone ? " Tez orada " + phone + " raqamingizga bog'lanamiz." : ''}`);
            cart = [];
            updateCartUI();
            cartModal.classList.remove('active');
        }
    });
}