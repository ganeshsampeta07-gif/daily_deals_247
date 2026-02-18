// ============================================
// DAILY DEALS - Main JavaScript File
// ============================================

// Admin Password (Default: admin123)
const ADMIN_PASSWORD = 'admin123';
const ADMIN_SESSION_KEY = 'dailyDealsAdminLogged';

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Check which page we're on
    const isAdminPage = document.getElementById('login-section') !== null;
    
    if (isAdminPage) {
        initializeAdmin();
    } else {
        initializeUserView();
    }
});

// ============================================
// USER VIEW FUNCTIONS
// ============================================

function initializeUserView() {
    renderProducts();
}

function renderProducts() {
    const productsGrid = document.getElementById('products-grid');
    const noProductsMessage = document.getElementById('no-products-message');
    
    if (!productsGrid) return;

    const products = getProductsFromStorage();
    
    if (products.length === 0) {
        productsGrid.style.display = 'none';
        noProductsMessage.style.display = 'block';
        return;
    }

    productsGrid.style.display = 'grid';
    noProductsMessage.style.display = 'none';
    productsGrid.innerHTML = '';

    products.forEach((product, index) => {
        const productCard = createProductCard(product, index);
        productsGrid.appendChild(productCard);
    });
}

function createProductCard(product, index) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="product-image">
        <div class="product-content">
            <h3 class="product-name">${escapeHtml(product.name)}</h3>
            <p class="product-description">${escapeHtml(product.description)}</p>
            <div class="product-footer">
                <button class="btn btn-buy" onclick="openAffiliateLink('${product.affiliateLink}')">
                    Buy Now →
                </button>
            </div>
        </div>
    `;
    return card;
}

function openAffiliateLink(link) {
    window.open(link, '_blank');
}

// ============================================
// ADMIN PANEL FUNCTIONS
// ============================================

function initializeAdmin() {
    const loginSection = document.getElementById('login-section');
    const adminPanel = document.getElementById('admin-panel');
    
    // Check if admin is already logged in
    if (isAdminLoggedIn()) {
        loginSection.style.display = 'none';
        adminPanel.style.display = 'block';
        renderAdminProducts();
    } else {
        loginSection.style.display = 'block';
        adminPanel.style.display = 'none';
    }

    // Set up event listeners
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', handleLogout);
    }

    const productForm = document.getElementById('product-form');
    if (productForm) {
        productForm.addEventListener('submit', handleAddProduct);
    }

    const uploadBtn = document.getElementById('upload-btn');
    const fileInput = document.getElementById('file-input');
    if (uploadBtn && fileInput) {
        uploadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            fileInput.click();
        });

        fileInput.addEventListener('change', handleFileUpload);
    }
}

function handleLogin(e) {
    e.preventDefault();
    const password = document.getElementById('admin-password').value;

    if (password === ADMIN_PASSWORD) {
        sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
        document.getElementById('login-section').style.display = 'none';
        document.getElementById('admin-panel').style.display = 'block';
        renderAdminProducts();
        clearPasswordField();
    } else {
        showErrorMessage('Incorrect password');
    }
}

function handleLogout() {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    document.getElementById('login-form').reset();
    document.getElementById('admin-panel').style.display = 'none';
    document.getElementById('login-section').style.display = 'flex';
    clearPasswordField();
}

function isAdminLoggedIn() {
    return sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
}

function handleAddProduct(e) {
    e.preventDefault();

    const image = document.getElementById('product-image').value.trim();
    const name = document.getElementById('product-name').value.trim();
    const description = document.getElementById('product-description').value.trim();
    const affiliateLink = document.getElementById('affiliate-link').value.trim();

    // Validation
    if (!image || !name || !description || !affiliateLink) {
        showErrorMessage('All fields are required');
        return;
    }

    if (!isValidUrl(image)) {
        showErrorMessage('Please enter a valid image URL');
        return;
    }

    if (!isValidUrl(affiliateLink)) {
        showErrorMessage('Please enter a valid affiliate link');
        return;
    }

    // Create product object
    const product = {
        id: Date.now(),
        image: image,
        name: name,
        description: description,
        affiliateLink: affiliateLink,
        createdAt: new Date().toISOString()
    };

    // Save to localStorage
    const products = getProductsFromStorage();
    products.push(product);
    localStorage.setItem('dailyDealsProducts', JSON.stringify(products));

    // Show success message
    showSuccessMessage('Product added successfully!');

    // Clear form
    document.getElementById('product-form').reset();

    // Refresh products list
    renderAdminProducts();

    // Scroll to products section
    setTimeout(() => {
        document.querySelector('.admin-products-section').scrollIntoView({ behavior: 'smooth' });
    }, 500);
}

function handleFileUpload(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(event) {
        document.getElementById('product-image').value = event.target.result;
    };
    reader.readAsDataURL(file);
}

function renderAdminProducts() {
    const productsList = document.getElementById('admin-products-list');
    const noProductsDiv = document.getElementById('admin-no-products');
    
    if (!productsList) return;

    const products = getProductsFromStorage();

    if (products.length === 0) {
        productsList.style.display = 'none';
        noProductsDiv.style.display = 'block';
        return;
    }

    productsList.style.display = 'grid';
    noProductsDiv.style.display = 'none';
    productsList.innerHTML = '';

    // Sort products by most recent first
    products.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    products.forEach((product) => {
        const productElement = createAdminProductCard(product);
        productsList.appendChild(productElement);
    });
}

function createAdminProductCard(product) {
    const card = document.createElement('div');
    card.className = 'admin-product-card';
    
    const createdDate = new Date(product.createdAt).toLocaleDateString();
    
    card.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="admin-product-image">
        <div class="admin-product-details">
            <h3>${escapeHtml(product.name)}</h3>
            <p><strong>Description:</strong> ${escapeHtml(product.description)}</p>
            <p><strong>Added:</strong> ${createdDate}</p>
            <a href="${product.affiliateLink}" target="_blank">View Affiliate Link →</a>
        </div>
        <div class="admin-product-actions">
            <button class="btn btn-danger" onclick="deleteProduct(${product.id})">
                🗑️ Delete
            </button>
        </div>
    `;
    
    return card;
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        let products = getProductsFromStorage();
        products = products.filter(p => p.id !== productId);
        localStorage.setItem('dailyDealsProducts', JSON.stringify(products));
        renderAdminProducts();
        showSuccessMessage('Product deleted successfully!');
    }
}

// ============================================
// STORAGE FUNCTIONS
// ============================================

function getProductsFromStorage() {
    const productsJson = localStorage.getItem('dailyDealsProducts');
    return productsJson ? JSON.parse(productsJson) : [];
}

// ============================================
// MESSAGE FUNCTIONS
// ============================================

function showSuccessMessage(message) {
    const messageDiv = document.getElementById('success-message');
    if (!messageDiv) return;

    const errorDiv = document.getElementById('error-message');
    if (errorDiv) {
        errorDiv.style.display = 'none';
    }

    messageDiv.querySelector('span').textContent = '✓ ' + message;
    messageDiv.style.display = 'block';

    // Auto-hide after 3 seconds
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}

function showErrorMessage(message) {
    const messageDiv = document.getElementById('error-message');
    if (!messageDiv) return;

    const successDiv = document.getElementById('success-message');
    if (successDiv) {
        successDiv.style.display = 'none';
    }

    messageDiv.querySelector('#error-text').textContent = message;
    messageDiv.style.display = 'block';

    // Auto-hide after 3 seconds
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function clearPasswordField() {
    const passwordField = document.getElementById('admin-password');
    if (passwordField) {
        passwordField.value = '';
    }
}
