# 🎉 DAILY DEALS - Affiliate Marketing Website

## 📋 Project Overview

**DAILY DEALS** is a modern, fully-functional affiliate marketing website built with pure HTML, CSS, and JavaScript. It features a public product showcase and a secure admin panel for managing products.

### Key Features
✅ Modern, professional design with gradient backgrounds  
✅ Fully responsive (mobile, tablet, desktop)  
✅ Smooth animations and transitions  
✅ Admin panel with password protection  
✅ Product management (add/delete)  
✅ LocalStorage for data persistence  
✅ No framework dependencies  
✅ No backend/database required  

---

## 📁 File Structure

```
new deals/
├── index.html          # Main user view
├── admin.html          # Admin control panel
├── style.css           # All styling
├── script.js           # All functionality
└── README.md          # This file
```

---

## 🚀 How to Run the Project

### Option 1: Using VS Code (Recommended)
1. Open VS Code
2. Open the folder: `c:\Users\GANESH\OneDrive\Documents\Desktop\new deals`
3. Install extension: "Live Server" by Ritwick Dey
4. Right-click on `index.html` → Select "Open with Live Server"
5. Website opens in your browser automatically

### Option 2: Direct Browser Opening
1. Navigate to: `c:\Users\GANESH\OneDrive\Documents\Desktop\new deals`
2. Double-click `index.html`
3. Website opens in your default browser

### Option 3: Using Terminal
```powershell
# Navigate to the project folder
cd "c:\Users\GANESH\OneDrive\Documents\Desktop\new deals"

# Open directly with default browser
ii index.html
```

---

## 📚 User Guide

### 👥 For Regular Users (index.html)

1. **View Products**
   - Open `index.html` in a browser
   - See all available products in card layout
   - Each card displays: Image, Name, Description

2. **Buy Products**
   - Click "Buy Now →" button on any product
   - Affiliate link opens in a new tab
   - You can complete your purchase

3. **What Users CANNOT Do**
   - Users cannot add products
   - Users cannot delete products
   - Users cannot edit products
   - No admin features visible to users

4. **No Products Available**
   - If no products exist, message says: "No Deals Available Today"

---

### 🔐 For Admin (admin.html)

1. **Access Admin Panel**
   - Click "Admin" in the navigation bar
   - Or go directly to: `admin.html`
   - You'll see login form

2. **Login to Admin Panel**
   - Default Password: **admin123**
   - Enter password and click "Login"
   - You now have access to admin controls

3. **Add New Product**
   - Fill in the form fields:
     - **Product Image**: Paste image URL OR click "Choose Image" to upload
     - **Product Name**: Enter product name
     - **Product Description**: Write product details
     - **Affiliate Link**: Enter the full URL (e.g., https://amazon.com/product)
   - Click "Add Product"
   - You'll see success message: "✓ Product added successfully!"
   - Product appears in "Manage Products" section below

4. **View All Products**
   - Scroll down to "Manage Products" section
   - See all products with:
     - Product image
     - Name, description, creation date
     - Affiliate link
     - Delete button

5. **Delete Products**
   - Click "🗑️ Delete" button on any product
   - Confirm deletion in popup
   - Product is removed instantly

6. **Logout**
   - Click "Logout" button in top right
   - Returns to login screen
   - Session ends (you'll need to login again to add/delete)

---

## 🔒 Security & Admin Settings

### Admin Password
- **Default Password**: `admin123`
- **Location**: Edit in `script.js`, line 7
- **How to Change**:
  ```javascript
  const ADMIN_PASSWORD = 'admin123';  // Change this value
  ```

### Session Management
- Admin login is session-based (per browser session)
- Logout clears the session
- Page refresh keeps you logged in
- Closing browser tab doesn't affect other tabs' sessions

### Data Storage
- All products stored in browser's localStorage
- Data persists even after:
  - Closing the browser
  - Restarting the computer
  - Clearing cache (localStorage survives)
- Data is private to this browser/device only
- Different devices have separate product lists

---

## 🎨 Customization

### Change Website Name
Edit `index.html` and `admin.html`:
```html
<!-- Line 5 in both files -->
<title>DAILY DEALS - Best Affiliate Products</title>

<!-- Change this too (Line 12-13) -->
<h1 class="brand-name">DAILY DEALS</h1>
```

### Change Colors
Edit `style.css` (lines 10-16):
```css
:root {
    --primary-color: #6366f1;      /* Change these colors */
    --secondary-color: #ec4899;
    --tertiary-color: #06b6d4;
    /* ... other colors ... */
}
```

### Change Admin Password
Edit `script.js` (line 7):
```javascript
const ADMIN_PASSWORD = 'admin123';  // Change to your password
```

### Change Gradient Background
Edit `style.css` (line 21):
```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
    /* Modify these hex colors */
}
```

---

## 📱 Features Explained

### 🎯 User Features
- **Product Cards**: Display product info beautifully
- **Buy Now Button**: Opens affiliate links in new tab
- **Responsive Design**: Works on all screen sizes
- **No Product Page**: Shows friendly message when empty
- **Navigation**: Quick access to Home and Admin

### 🛠️ Admin Features
- **Password Protection**: Only admin can access with password
- **Add Products**: Simple form to add new products
- **Product Management**: View all products with details
- **Delete Products**: Remove unwanted products
- **Image Upload**: Two options:
  - Paste image URL
  - Upload image from computer
- **Confirmation Messages**: Visual feedback for actions
- **Responsive Admin Panel**: Works on all devices

---

## 🐛 Troubleshooting

### Products Not Showing
1. Check if you added any products in admin panel
2. Make sure you're logged in to add products
3. Refresh the page

### Can't Login as Admin
1. Default password is: `admin123`
2. Check if caps lock is on
3. Make sure you're on the correct page (`admin.html`)

### Image Not Loading
1. Make sure image URL is correct
2. URL should start with `http://` or `https://`
3. Image server should be accessible

### Affiliate Link Not Opening
1. Check if URL is complete (starts with `http://` or `https://`)
2. Make sure the link is valid
3. Try visiting the link directly in browser

### Data Cleared/Products Gone
1. Check if you opened in private/incognito mode
   - localStorage doesn't work in private mode
2. Check if you cleared browser cache
3. Try adding products again

### Website Looks Weird
1. Try refreshing the page (Ctrl + R)
2. Clear browser cache (Ctrl + Shift + Delete)
3. Try different browser

---

## 📊 Technical Details

### Technologies Used
- **HTML5**: Structure and semantic markup
- **CSS3**: Modern styling, gradients, animations
- **Vanilla JavaScript**: All functionality, no libraries
- **localStorage API**: Data persistence
- **sessionStorage**: Admin session management

### Browser Compatibility
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

### Data Format (localStorage)
Products stored as JSON array:
```javascript
[
  {
    "id": 1708364800000,
    "image": "https://...",
    "name": "Product Name",
    "description": "Product Description",
    "affiliateLink": "https://...",
    "createdAt": "2026-02-18T..."
  }
]
```

---

## 🎁 Sample Products to Test

Try adding these test products:

**Product 1:**
- Name: Wireless Headphones
- Description: Premium sound quality with noise cancellation
- Image: https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400
- Link: https://amazon.com/s?k=wireless+headphones

**Product 2:**
- Name: Portable Charger
- Description: Fast charging 20000mAh capacity battery
- Image: https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400
- Link: https://amazon.com/s?k=portable+charger

---

## 💡 Tips & Best Practices

1. **Use Quality Images**
   - Preferably 400x300px or larger
   - Use HTTPS URLs for better security
   - Unsplash and Pexels have free images

2. **Write Good Descriptions**
   - Be clear and concise
   - Highlight key benefits
   - Keep under 2-3 sentences

3. **Affiliate Links**
   - Make sure links are valid
   - Test before adding
   - Use shortened URLs if needed

4. **Backup Your Products**
   - localStorage data is tied to browser
   - Export your products periodically
   - Consider adding export feature

5. **Security Notes**
   - Don't use important passwords
   - Password is stored in JavaScript (visible)
   - For real websites, use proper backend auth

---

## 📞 Need Help?

- Check the troubleshooting section above
- Review the code comments in files
- Test with sample products first
- Make sure all files are in same folder

---

## 📄 License

This project is for personal use. Modify as needed!

---

**Version**: 1.0  
**Created**: February 2026  
**Status**: ✅ Production Ready

Enjoy your affiliate marketing website! 🚀
