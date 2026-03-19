// 1. THEME TOGGLE LOGIC
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeToggle.innerText = isDark ? '🌙' : '☀️';
});

const searchInput = document.getElementById('product-search');
searchInput.addEventListener('keyup', (e) => {
    const term = e.target.value.toLowerCase();
    const cards = document.querySelectorAll('.product-card');
    let found = false;


    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        if (title.includes(term)) {
            card.style.display = "block";
            found = true;
        } else {
            card.style.display = "none";
        }

    });

    // Optional: show a message if nothing found
    const grid = document.querySelector('.product-grid');
    if (!found) {
        if (!document.getElementById('no-results')) {
            grid.insertAdjacentHTML('afterend', '<p id="no-results" style="text-align:center; margin-top:20px;">No products match your search.</p>');
        }
    } else {
        const msg = document.getElementById('no-results');
        if (msg) msg.remove();
    }
});

// --- UPDATED CART LOGIC ---
const cartSidebar = document.getElementById('cart-sidebar');
const cartOverlay = document.getElementById('cart-overlay');
const cartBtn = document.querySelector('.cart-btn');
const closeCart = document.getElementById('close-cart');
const itemsContainer = document.getElementById('cart-items-container');

// Open Cart
cartBtn.addEventListener('click', (e) => {
    e.preventDefault();
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('show');
});
// --- CHECKOUT ANIMATION LOGIC ---
    const checkoutBtn = document.querySelector('.checkout-btn');

    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                alert("Your cart is empty!");
                return;
            }

            // 1. Clear the sidebar and show a spinner
            itemsContainer.innerHTML = `
                <div style="text-align:center; margin-top:50px;">
                    <div class="spinner"></div>
                    <p>Processing your order...</p>
                </div>
            `;
            
            // Hide the footer (total and button) during processing
            const cartFooter = document.querySelector('.cart-footer');
            if(cartFooter) cartFooter.style.display = 'none';

            // 2. Wait 2 seconds (simulate a bank/server check)
            setTimeout(() => {
                // 3. Show the Success Message
                itemsContainer.innerHTML = `
                    <div class="success-message">
                        <span class="success-icon">✅</span>
                        <h3>Order Placed!</h3>
                        <p>Thank you for shopping with Melaku E-Shopping. Your items will arrive soon!</p>
                        <button onclick="location.reload()" class="btn" style="margin-top:20px;">Shop Again</button>
                    </div>
                `;
                
                // Reset the actual cart data
                cart = [];
                if(cartBtn) cartBtn.innerText = `Cart (0)`;
            }, 2000);
        });
    }

// Close Cart
const hideCart = () => {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
};

closeCart.addEventListener('click', hideCart);
cartOverlay.addEventListener('click', hideCart);

// Add to Cart Functionality
let cart = [];

document.querySelectorAll('.add-to-cart').forEach(button => {
    button.addEventListener('click', () => {
        const card = button.closest('.product-card');
        const product = {
            name: card.querySelector('h3').innerText,
            price: card.querySelector('.price').innerText,
            img: card.querySelector('img').src
        };
        
        cart.push(product);
        updateCartUI();
        
        // Show the cart automatically when item is added
        cartSidebar.classList.add('open');
        cartOverlay.classList.add('show');
    });
});

function updateCartUI() {
    // Update Nav Counter
    cartBtn.innerText = `Cart (${cart.length})`;
    
    // Clear container
    itemsContainer.innerHTML = '';
    
    if (cart.length === 0) {
        itemsContainer.innerHTML = '<p class="empty-msg">Your cart is empty.</p>';
        return;
    }

    cart.forEach((item, index) => {
        const itemHtml = `
            <div class="cart-item" style="display:flex; gap:10px; margin-bottom:15px; align-items:center;">
                <img src="${item.img}" style="width:50px; height:50px; object-fit:cover; border-radius:5px;">
                <div style="flex-grow:1;">
                    <h4 style="font-size:0.9rem;">${item.name}</h4>
                    <p style="color:var(--accent); font-weight:bold;">${item.price}</p>
                </div>
                <button onclick="removeFromCart(${index})" style="background:none; border:none; cursor:pointer;">🗑️</button>
            </div>
        `;
        itemsContainer.insertAdjacentHTML('beforeend', itemHtml);
    });
}

// Global function to remove items
window.removeFromCart = (index) => {
    cart.splice(index, 1);
    updateCartUI();
};
// Scroll Reveal Logic
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

// Apply it to sections and cards
document.querySelectorAll('section, .product-card').forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
    document.addEventListener('DOMContentLoaded', () => {
    
    // ... (All your existing Cart, Theme, and Sidebar code is up here) ...

    // --- NEWSLETTER POPUP LOGIC ---
    const newsletter = document.getElementById('newsletter-overlay');
    const closeNl = document.getElementById('close-newsletter');
    const noThanks = document.getElementById('no-thanks');
    const nlForm = document.getElementById('newsletter-form');

    // Function to show popup
    const showNewsletter = () => {
        // Check if the user has already seen it in this session
        if (!sessionStorage.getItem('newsletterShown')) {
            if(newsletter) newsletter.style.display = 'flex';
        }
    };

    // Trigger the popup after 5 seconds
    setTimeout(showNewsletter, 5000);

    const hideNewsletter = () => {
        if(newsletter) {
            newsletter.style.display = 'none';
            // Save to session so it doesn't pop up again until they close the tab
            sessionStorage.setItem('newsletterShown', 'true');
        }
    };

    // Close listeners
    if(closeNl) closeNl.addEventListener('click', hideNewsletter);
    if(noThanks) noThanks.addEventListener('click', hideNewsletter);

    // Form Submit listener
    if(nlForm) {
        nlForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert("Welcome to the club! Check your email for that 10% discount code.");
            hideNewsletter();
        });
    }

}); // <--- THIS IS THE END OF YOUR DOMCONTENTLOADED BLOCK
document.addEventListener('DOMContentLoaded', () => {
    
    // ... (Everything else: Cart, Theme, Newsletter, etc.) ...

    // --- BACK TO TOP LOGIC ---
    const backToTopBtn = document.getElementById('back-to-top');

    // This part watches the page as you scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            // Show the button after scrolling down 400px
            if(backToTopBtn) backToTopBtn.style.display = "flex";
        } else {
            // Hide it when near the top
            if(backToTopBtn) backToTopBtn.style.display = "none";
        }
    });

    // This part handles the actual click
    if(backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth' // This makes it slide up nicely
            });
        });
    }

}); // <--- THE VERY LAST LINE OF YOUR FILE
document.addEventListener('DOMContentLoaded', () => {
    
    // ... (Your Cart, Theme, Newsletter, and Back to Top code) ...

    // --- PRODUCT MODAL LOGIC ---
    const modal = document.getElementById('product-modal');
    const modalImage = document.getElementById('modal-image');
    const modalTitle = document.getElementById('modal-title');
    const modalPrice = document.getElementById('modal-price');
    const closeModal = document.querySelector('.close-modal');

    // 1. Find all product images and make them clickable
    const productImages = document.querySelectorAll('.product-card img');
    
    productImages.forEach(img => {
        // Change cursor so user knows it's clickable
        img.style.cursor = "zoom-in";

        img.addEventListener('click', () => {
            // Find the card this image belongs to
            const card = img.closest('.product-card');
            
            // Extract the info from that specific card
            const titleText = card.querySelector('h3').innerText;
            const priceText = card.querySelector('.price').innerText;

            // Update the Modal with this data
            if(modalImage) modalImage.src = img.src;
            if(modalTitle) modalTitle.innerText = titleText;
            if(modalPrice) modalPrice.innerText = priceText;

            // Show the modal
            if(modal) modal.style.display = "flex";
        });
    });

    // 2. Close the modal when 'X' is clicked
    if(closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = "none";
        });
    }

    // 3. Close the modal if the user clicks the dark background
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = "none";
        }
    });

}); // <--- THE VERY LAST LINE OF YOUR SCRIPT.JS
document.addEventListener('DOMContentLoaded', () => {
    
    // ... (All your previous code: Cart, Theme, Modal, etc.) ...

    // --- CLICK TO COPY LOGIC ---
    const copyBtn = document.getElementById('copy-btn');
    const couponCode = document.getElementById('coupon-code');

    // Make sure the button exists before adding the listener
    if (copyBtn && couponCode) {
        copyBtn.addEventListener('click', () => {
            // This line does the actual copying to the user's clipboard
            navigator.clipboard.writeText(couponCode.innerText).then(() => {
                
                // 1. Change button appearance to show success
                copyBtn.innerText = "Copied!";
                copyBtn.style.backgroundColor = "#27ae60"; // Turn green
                
                // 2. Wait 2 seconds, then change it back to original
                setTimeout(() => {
                    copyBtn.innerText = "Copy";
                    copyBtn.style.backgroundColor = ""; // Goes back to CSS color
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy: ', err);
            });
        });
    }

});// --- FIXED TELEGRAM SHARE LOGIC ---
document.querySelectorAll('.share-btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // 1. STOP the Modal from opening
        e.preventDefault();
        e.stopPropagation(); 

        // 2. Get the data from the card
        const card = this.closest('.product-card');
        const productName = card.querySelector('h3').innerText;
        const productPrice = card.querySelector('.price').innerText;
        
        // 3. Create the Telegram Link
        const message = encodeURIComponent(`Check out this ${productName} for ${productPrice} on Melaku E-Shopping! 🇪🇹`);
        const url = encodeURIComponent(window.location.href);
        const telegramUrl = `https://t.me/share/url?url=${url}&text=${message}`;

        // 4. Open the window
        window.open(telegramUrl, '_blank');
    }, true); // The 'true' here makes the button click a priority!
    // --- HAMBURGER MENU LOGIC ---
    const menuIcon = document.getElementById('menu-icon');
    const navLinks = document.getElementById('nav-links');

    if (menuIcon && navLinks) {
        menuIcon.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Optional: Change icon from ☰ to X when open
            const icon = menuIcon.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });
    }
});
        });
        // --- CONTACT MODAL LOGIC ---
function openContact() {
    document.getElementById('contact-modal').style.display = 'flex';
}

function closeContact() {
    document.getElementById('contact-modal').style.display = 'none';
}

// Update your footer link to: <a href="javascript:void(0)" onclick="openContact()">Contact</a>

// Prevent form from refreshing the page
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert("Thanks! Melaku will get back to you soon.");
        closeContact();
    });
}
 