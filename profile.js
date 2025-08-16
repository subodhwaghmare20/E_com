// Profile Management System for Go Kart E-Commerce

document.addEventListener('DOMContentLoaded', function() {
    checkAuthAndLoadProfile();
    setupProfileEventListeners();
    updateCartBadge();
});

// Check authentication and load profile data
function checkAuthAndLoadProfile() {
    const currentUser = auth.getCurrentUser();
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }

    // Update user name in navigation
    updateUserName(currentUser);
    
    loadUserData();
    setupTabNavigation();
    loadAddresses();
    loadPreferences();
}

// Setup event listeners
function setupProfileEventListeners() {
    // Personal information form
    const personalForm = document.getElementById('personalForm');
    if (personalForm) {
        personalForm.addEventListener('submit', handlePersonalInfoUpdate);
    }

    // Password change form
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
        passwordForm.addEventListener('submit', handlePasswordChange);
    }

    // User menu toggle
    const userMenuToggle = document.getElementById('userMenuToggle');
    if (userMenuToggle) {
        userMenuToggle.addEventListener('click', toggleUserMenu);
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        const dropdown = document.getElementById('userDropdown');
        const toggle = document.getElementById('userMenuToggle');
        
        if (dropdown && !dropdown.contains(e.target) && !toggle.contains(e.target)) {
            dropdown.classList.remove('show');
        }
    });
}

// Load user data into form
function loadUserData() {
    const currentUser = auth.getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === currentUser.id);

    if (user) {
        document.getElementById('profileFirstName').value = user.firstName || '';
        document.getElementById('profileLastName').value = user.lastName || '';
        document.getElementById('profileEmail').value = user.email || '';
        document.getElementById('profilePhone').value = user.phone || '';
        document.getElementById('profileDateOfBirth').value = user.dateOfBirth || '';
        document.getElementById('profileGender').value = user.gender || '';
    }
}

// Setup tab navigation
function setupTabNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const tabContents = document.querySelectorAll('.tab-content');

    navItems.forEach(item => {
        item.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(tab => tab.classList.remove('active'));
            
            // Add active class to clicked item and corresponding tab
            this.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });
}

// Handle personal information update
function handlePersonalInfoUpdate(e) {
    e.preventDefault();
    
    const currentUser = auth.getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex === -1) {
        auth.showNotification('User not found', 'error');
        return;
    }

    const updatedData = {
        firstName: document.getElementById('profileFirstName').value.trim(),
        lastName: document.getElementById('profileLastName').value.trim(),
        phone: document.getElementById('profilePhone').value.trim(),
        dateOfBirth: document.getElementById('profileDateOfBirth').value,
        gender: document.getElementById('profileGender').value
    };

    // Validate required fields
    if (!updatedData.firstName || !updatedData.lastName || !updatedData.phone) {
        auth.showNotification('Please fill in all required fields', 'error');
        return;
    }

    // Validate phone number
    if (!isValidPhone(updatedData.phone)) {
        auth.showNotification('Please enter a valid phone number', 'error');
        return;
    }

    // Update user data
    users[userIndex] = { ...users[userIndex], ...updatedData };
    localStorage.setItem('users', JSON.stringify(users));

    // Update current user session
    const updatedCurrentUser = { ...currentUser, ...updatedData };
    localStorage.setItem('currentUser', JSON.stringify(updatedCurrentUser));

    auth.showNotification('Profile updated successfully!', 'success');
}

// Handle password change
function handlePasswordChange(e) {
    e.preventDefault();
    
    const currentUser = auth.getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex === -1) {
        auth.showNotification('User not found', 'error');
        return;
    }

    const currentPassword = document.getElementById('currentPassword').value;
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;

    // Validate current password
    if (users[userIndex].password !== currentPassword) {
        auth.showNotification('Current password is incorrect', 'error');
        return;
    }

    // Validate new password
    if (newPassword.length < 6) {
        auth.showNotification('New password must be at least 6 characters long', 'error');
        return;
    }

    if (newPassword !== confirmNewPassword) {
        auth.showNotification('New passwords do not match', 'error');
        return;
    }

    // Update password
    users[userIndex].password = newPassword;
    localStorage.setItem('users', JSON.stringify(users));

    // Clear form
    document.getElementById('currentPassword').value = '';
    document.getElementById('newPassword').value = '';
    document.getElementById('confirmNewPassword').value = '';

    auth.showNotification('Password changed successfully!', 'success');
}

// Load addresses
function loadAddresses() {
    const currentUser = auth.getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === currentUser.id);
    const addressesList = document.getElementById('addressesList');

    if (!addressesList) return;

    if (!user.addresses || user.addresses.length === 0) {
        addressesList.innerHTML = `
            <div class="empty-addresses">
                <i class="fa-solid fa-map-marker-alt"></i>
                <h3>No addresses saved</h3>
                <p>Add your first address to make checkout faster!</p>
            </div>
        `;
        return;
    }

    let addressesHtml = '';
    user.addresses.forEach((address, index) => {
        addressesHtml += `
            <div class="address-item">
                <div class="address-header">
                    <div class="address-title">${address.title || 'Address ' + (index + 1)}</div>
                    <div class="address-actions">
                        <button onclick="editAddress(${index})" title="Edit">
                            <i class="fa-solid fa-edit"></i>
                        </button>
                        <button onclick="deleteAddress(${index})" title="Delete">
                            <i class="fa-solid fa-trash"></i>
                        </button>
                    </div>
                </div>
                <div class="address-details">
                    ${address.street}<br>
                    ${address.city}, ${address.state} ${address.zipCode}<br>
                    ${address.country}
                </div>
            </div>
        `;
    });

    addressesList.innerHTML = addressesHtml;
}

// Add new address
function addNewAddress() {
    const addressData = prompt('Enter address details (format: Street, City, State, ZIP, Country)');
    
    if (!addressData) return;

    const parts = addressData.split(',').map(part => part.trim());
    if (parts.length < 5) {
        auth.showNotification('Please provide complete address information', 'error');
        return;
    }

    const newAddress = {
        title: 'Home Address',
        street: parts[0],
        city: parts[1],
        state: parts[2],
        zipCode: parts[3],
        country: parts[4]
    };

    const currentUser = auth.getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex === -1) {
        auth.showNotification('User not found', 'error');
        return;
    }

    if (!users[userIndex].addresses) {
        users[userIndex].addresses = [];
    }

    users[userIndex].addresses.push(newAddress);
    localStorage.setItem('users', JSON.stringify(users));

    loadAddresses();
    auth.showNotification('Address added successfully!', 'success');
}

// Edit address
function editAddress(index) {
    const currentUser = auth.getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === currentUser.id);
    const address = user.addresses[index];

    const newAddressData = prompt(
        'Edit address details',
        `${address.street}, ${address.city}, ${address.state}, ${address.zipCode}, ${address.country}`
    );

    if (!newAddressData) return;

    const parts = newAddressData.split(',').map(part => part.trim());
    if (parts.length < 5) {
        auth.showNotification('Please provide complete address information', 'error');
        return;
    }

    const updatedAddress = {
        title: address.title,
        street: parts[0],
        city: parts[1],
        state: parts[2],
        zipCode: parts[3],
        country: parts[4]
    };

    const userIndex = users.findIndex(u => u.id === currentUser.id);
    users[userIndex].addresses[index] = updatedAddress;
    localStorage.setItem('users', JSON.stringify(users));

    loadAddresses();
    auth.showNotification('Address updated successfully!', 'success');
}

// Delete address
function deleteAddress(index) {
    if (!confirm('Are you sure you want to delete this address?')) return;

    const currentUser = auth.getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    users[userIndex].addresses.splice(index, 1);
    localStorage.setItem('users', JSON.stringify(users));

    loadAddresses();
    auth.showNotification('Address deleted successfully!', 'success');
}

// Load preferences
function loadPreferences() {
    const currentUser = auth.getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.id === currentUser.id);

    if (user && user.preferences) {
        document.getElementById('orderUpdates').checked = user.preferences.orderUpdates || false;
        document.getElementById('promotionalEmails').checked = user.preferences.promotionalEmails || false;
        document.getElementById('newsletter').checked = user.preferences.newsletter || false;
        document.getElementById('profileVisibility').checked = user.preferences.profileVisibility || false;
    }
}

// Save preferences
function savePreferences() {
    const currentUser = auth.getCurrentUser();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userIndex = users.findIndex(u => u.id === currentUser.id);

    if (userIndex === -1) {
        auth.showNotification('User not found', 'error');
        return;
    }

    const preferences = {
        orderUpdates: document.getElementById('orderUpdates').checked,
        promotionalEmails: document.getElementById('promotionalEmails').checked,
        newsletter: document.getElementById('newsletter').checked,
        profileVisibility: document.getElementById('profileVisibility').checked
    };

    if (!users[userIndex].preferences) {
        users[userIndex].preferences = {};
    }

    users[userIndex].preferences = { ...users[userIndex].preferences, ...preferences };
    localStorage.setItem('users', JSON.stringify(users));

    auth.showNotification('Preferences saved successfully!', 'success');
}

// Toggle user menu dropdown
function toggleUserMenu() {
    const dropdown = document.getElementById('userDropdown');
    dropdown.classList.toggle('show');
}

// Update cart badge
function updateCartBadge() {
    const badge = document.getElementById('cartBadge');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let totalItems = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    
    if (badge) {
        if (totalItems > 0) {
            badge.textContent = totalItems;
            badge.style.display = 'inline-block';
            badge.classList.remove('pop-badge');
            void badge.offsetWidth; // trigger reflow for animation
            badge.classList.add('pop-badge');
        } else {
            badge.style.display = 'none';
        }
    }
}

// Utility functions
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

// Update user name in navigation
function updateUserName(currentUser) {
    const userName = document.getElementById('userName');
    const dropdownUserName = document.getElementById('dropdownUserName');
    
    if (userName) {
        userName.textContent = currentUser.firstName;
    }
    
    if (dropdownUserName) {
        dropdownUserName.textContent = currentUser.firstName;
    }
}

// Global logout function
function logout() {
    auth.logout();
}

// Export functions for use in other files
window.profile = {
    loadUserData,
    loadAddresses,
    loadPreferences,
    savePreferences,
    addNewAddress,
    editAddress,
    deleteAddress,
    updateUserName
};
