let allRecipes = []; 
let cartItems = [];

async function fetchRecipes() {
    const recipeList = document.getElementById('recipe-list');
    try {
        const response = await fetch('https://melaku-e-shopping.onrender.com');
        allRecipes = await response.json();
        renderRecipes(allRecipes);
    } catch (error) {
        recipeList.innerHTML = "<li>Server is offline! Please restart index.js</li>";
    }
}
function renderRecipes(recipes) {
    const recipeList = document.getElementById('recipe-list');
    recipeList.innerHTML = recipes.map((recipe, index) => {
        const stars = "⭐".repeat(recipe.rating || 5);
        return `
            <li class="recipe-card" style="animation: fadeInUp 0.5s ease forwards ${index * 0.1}s; opacity: 0;">
                <img src="${recipe.image}" class="recipe-img">
                <div class="card-content">
                    <div class="rating-box">${stars}</div>
                    <strong style="font-size: 1.2rem;">${recipe.title}</strong>
                    <p class="price-tag">${recipe.price} ETB</p>
                    <div class="ingredients-container">
                        <p>${recipe.ingredients.join(' • ')}</p>
                    </div>
                    <button class="order-btn" onclick="addToCart('${recipe.title}', ${recipe.price})">
                        <i class="fas fa-plus"></i> Add to Cart
                    </button>
                </div>
            </li>
        `;
    }).join('');
}

function addToCart(name, price) {
    const addSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3");

function addToCart(name, price) {
    addSound.play(); // Play short pop sound
    cartItems.push({ name, price });
    updateCartUI();
}
    // Force the price to be a number just in case
    const itemPrice = Number(price);
    cartItems.push({ name: name, price: itemPrice });
    
    console.log(`Added ${name} to cart. Total items: ${cartItems.length}`);
    updateCartUI();
    
}

function updateCartUI() {
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    // We target the yellow bar (it might be #cart-status or .glass-cart)
    const floatingCart = document.querySelector('.glass-cart') || document.getElementById('cart-status');

    if (!floatingCart) return; // Safety check

    cartCount.innerText = cartItems.length;
    cartTotal.innerText = total;

    // Show/Hide and Size control
    if (cartItems.length > 0) {
        floatingCart.style.display = "flex";
        floatingCart.style.height = "auto"; // Prevents vertical stretching
        floatingCart.classList.add('cart-bump');
        setTimeout(() => floatingCart.classList.remove('cart-bump'), 300);
    } else {
        floatingCart.style.display = "none";
    }
}
function clearCart() {
    cartItems = [];
    updateCartUI();
}

function showCheckout() {
    console.log("Checkout function triggered"); // Test this in the F12 Console
    
    const modal = document.getElementById('checkout-modal');
    const summaryList = document.getElementById('order-summary-list');
    const modalTotalText = document.getElementById('modal-total');

    // 1. Check if the cart is empty
    if (cartItems.length === 0) {
        alert("Your cart is empty! Add some food first. 😊");
        return;
    }

    // 2. Calculate the Total
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);

    // 3. Create the list items for the modal
    // Note the .join('') - this is critical to avoid commas appearing in your HTML
    summaryList.innerHTML = cartItems.map(item => `
        <li>
            <span>${item.name}</span>
            <span>${item.price} ETB</span>
        </li>
    `).join('');

    // 4. Update the total and show the modal
    modalTotalText.innerText = total;
    modal.style.display = "flex"; 
}

function closeCheckout() {
    document.getElementById('checkout-modal').style.display = "none";
}
function confirmPurchase() {
    const notes = document.getElementById('order-notes').value;
    
    // Create a final message
    let message = "🎉 Order Confirmed!\n\n";
    if (notes) {
        message += `Note: "${notes}"\n\n`;
    }
    message += "Melaku's Kitchen is starting your order.";

    alert(message);
    
    // Clear the notes box for the next order
    document.getElementById('order-notes').value = "";
    
    clearCart();
    closeCheckout();
}

fetchRecipes();
function filterCategory(category) {
    // 1. Update button colors (UI)
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if(btn.innerText === category) btn.classList.add('active');
    });

    // 2. Filter the data
    if (category === 'All') {
        renderRecipes(allRecipes);
    } else {
        const filtered = allRecipes.filter(recipe => recipe.category === category);
        renderRecipes(filtered);
    }
}
function updateCartUI() {
    const total = cartItems.reduce((sum, item) => sum + item.price, 0);
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    const floatingCart = document.getElementById('floating-cart');

    cartCount.innerText = cartItems.length;
    cartTotal.innerText = total;

    // Add a "bump" animation effect
    floatingCart.classList.add('cart-bump');
    setTimeout(() => {
        floatingCart.classList.remove('cart-bump');
    }, 300);

    // Show/Hide cart based on items
    if (cartItems.length > 0) {
        floatingCart.style.display = "flex";
        floatingCart.style.opacity = "1";
    } else {
        floatingCart.style.opacity = "0";
        setTimeout(() => { floatingCart.style.display = "none"; }, 400);
    }
}
function confirmPurchase() {
    console.log("Confirm button clicked!");

    // 1. Get the notes from the text area
    const notes = document.getElementById('order-notes') ? document.getElementById('order-notes').value : "";
    
    // 2. Create a success message
    let message = "🎉 እናመሰግናለን! (Thank you!)\nYour order has been placed.\n";
    if (notes) {
        message += `\nSpecial Request: "${notes}"`;
    }
// 1. Create the audio object with a professional "Ding" sound
const successSound = new Audio("https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3");

function confirmPurchase() {
    // 2. Play the sound immediately when clicked
    successSound.play().catch(error => console.log("Sound blocked by browser:", error));

    const notes = document.getElementById('order-notes') ? document.getElementById('order-notes').value : "";
    
    // 3. Success message
    let message = "🎉 እናመሰግናለን! (Thank you!)\nYour order has been placed.";
    if (notes) message += `\n\nRequest: "${notes}"`;

    alert(message);

    // 4. Reset UI
    clearCart();
    closeCheckout();
}
    // 3. Show the success alert
    alert(message);

    // 4. Reset everything
    clearCart();        // Empties the cart array
    closeCheckout();    // Hides the modal
    
    console.log("Order processed and cart cleared.");
}
function showInfo(type) {
    const modal = document.getElementById('info-modal');
    const body = document.getElementById('info-body');
    
    let content = "";
    
    if (type === 'about') {
        content = `
            <h2 style="color:var(--primary)">About Melaku's Kitchen</h2>
            <p>We are a family-owned business dedicated to bringing you the best Ethiopian cuisine. Our mission is to combine traditional cooking with modern technology for a seamless ordering experience.</p>
            <img src="https://images.unsplash.com/photo-1547928576-a4a33237eceb?q=80&w=500" style="width:100%; border-radius:15px; margin-top:15px;">
        `;
    } else if (type === 'contact') {
        content = `
            <h2 style="color:var(--primary)">Contact Us</h2>
            <p>Have questions? Reach out to us anytime!</p>
            <p><strong>📍 Address:</strong> Bole, Addis Ababa</p>
            <p><strong>📞 Phone:</strong> +251 911 000 000</p>
            <p><strong>📧 Email:</strong> support@melaku.com</p>
            <hr style="border:0.5px solid #333; margin:20px 0;">
            <p>Working Hours: Mon-Sun (8:00 AM - 10:00 PM)</p>
        `;
    }

    body.innerHTML = content;
    modal.style.display = "flex";
}

function closeInfo() {
    document.getElementById('info-modal').style.display = "none";
}
function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById('theme-icon');
    
    // Toggle the class
    body.classList.toggle('light-mode');
    
    // Change the icon and save preference
    if (body.classList.contains('light-mode')) {
        icon.classList.replace('fa-moon', 'fa-sun');
        localStorage.setItem('theme', 'light');
    } else {
        icon.classList.replace('fa-sun', 'fa-moon');
        localStorage.setItem('theme', 'dark');
    }
}

// Check for saved theme when the page loads
window.onload = () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        document.getElementById('theme-icon').classList.replace('fa-moon', 'fa-sun');
    }
    // Call your existing load functions here (like fetching recipes)
    fetchRecipes(); 
};
function showCheckout() {
    const summaryList = document.getElementById('order-summary-list');
    
    if (cartItems.length === 0) {
        summaryList.innerHTML = `
            <div style="text-align:center; padding: 20px;">
                <i class="fas fa-shopping-basket" style="font-size: 3rem; color: #444;"></i>
                <p>Your basket is empty!</p>
                <button onclick="closeCheckout()" class="order-btn">Go find some food</button>
            </div>
        `;
        document.getElementById('checkout-modal').style.display = "flex";
        return;
    }
    // ... rest of your code
}
const featuredDishes = [
    { title: "Special Shekla Tibs", desc: "Sizzling beef with fresh rosemary.", img: "images/shekla tibs.jpg", price: 350 },
    { title: "Gorgon Kitfo", desc: "Premium minced beef with niter kibbeh.", img: "images/kitfo.jpg", price: 450 },
    { title: "Melaku's Veggie Platter", desc: "Authentic fasting Beyaynetu.", img: "images/melaku.jpg", price: 280 }
];

let currentSlide = 0;

function updateHero() {
    const dish = featuredDishes[currentSlide];
    document.getElementById('hero-title').innerText = dish.title;
    document.getElementById('hero-desc').innerText = dish.desc;
    document.getElementById('hero-img').src = dish.img;

    currentSlide = (currentSlide + 1) % featuredDishes.length;
}

// Change slide every 5 seconds
setInterval(updateHero, 5000);

// Function for the Hero button
function addFeaturedToCart() {
    const dish = featuredDishes[currentSlide === 0 ? featuredDishes.length - 1 : currentSlide - 1];
    addToCart(dish.title, dish.price);
}
function handleSubscribe(event) {
    event.preventDefault(); // Prevents the page from refreshing
    
    const emailInput = document.getElementById('news-email');
    const email = emailInput.value;
    
    if (email) {
        // Play your success sound if you want!
        if (typeof successSound !== 'undefined') successSound.play();
        
        alert(`🙏 እናመሰግናለን! (Thank you!)\nWe've sent a 10% discount code to: ${email}`);
        
        emailInput.value = ""; // Clear the input
    }
}