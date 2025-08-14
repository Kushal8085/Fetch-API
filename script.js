// DOM elements
const userContainer = document.getElementById('userContainer');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const errorText = document.getElementById('errorText');
const reloadBtn = document.getElementById('reloadBtn');
const retryBtn = document.getElementById('retryBtn');

// API endpoint
const API_URL = 'https://jsonplaceholder.typicode.com/users';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    fetchUserData();
    
    // Event listeners
    reloadBtn.addEventListener('click', () => {
        fetchUserData();
    });
    
    retryBtn.addEventListener('click', () => {
        fetchUserData();
    });
});

// Main function to fetch user data
async function fetchUserData() {
    try {
        showLoading();
        hideError();
        clearUserContainer();
        
        // Add a small delay to show loading state
        await new Promise(resolve => setTimeout(resolve, 500));
        
        const response = await fetch(API_URL);
        
        // Check if response is ok
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const users = await response.json();
        
        // Validate data
        if (!Array.isArray(users) || users.length === 0) {
            throw new Error('No user data received from API');
        }
        
        hideLoading();
        displayUsers(users);
        
    } catch (error) {
        hideLoading();
        handleError(error);
    }
}

// Display users in the container
function displayUsers(users) {
    userContainer.innerHTML = '';
    
    users.forEach((user, index) => {
        const userCard = createUserCard(user, index);
        userContainer.appendChild(userCard);
    });
    
    // Add fade-in animation
    userContainer.classList.add('fade-in');
    setTimeout(() => {
        userContainer.classList.remove('fade-in');
    }, 500);
}

// Create individual user card
function createUserCard(user, index) {
    const card = document.createElement('div');
    card.className = 'user-card';
    card.style.animationDelay = `${index * 0.1}s`;
    
    // Extract address information
    const address = user.address;
    const fullAddress = `${address.street}, ${address.suite}, ${address.city}, ${address.zipcode}`;
    
    card.innerHTML = `
        <div class="user-header">
            <div class="user-avatar">
                <span class="avatar-text">${user.name.charAt(0)}</span>
            </div>
            <div class="user-basic-info">
                <h3 class="user-name">${user.name}</h3>
                <p class="user-username">@${user.username}</p>
            </div>
        </div>
        
        <div class="user-details">
            <div class="detail-item">
                <span class="detail-icon">📧</span>
                <div class="detail-content">
                    <span class="detail-label">Email</span>
                    <span class="detail-value">${user.email}</span>
                </div>
            </div>
            
            <div class="detail-item">
                <span class="detail-icon">📍</span>
                <div class="detail-content">
                    <span class="detail-label">Address</span>
                    <span class="detail-value">${fullAddress}</span>
                </div>
            </div>
            
            <div class="detail-item">
                <span class="detail-icon">📞</span>
                <div class="detail-content">
                    <span class="detail-label">Phone</span>
                    <span class="detail-value">${user.phone}</span>
                </div>
            </div>
            
            <div class="detail-item">
                <span class="detail-icon">🌐</span>
                <div class="detail-content">
                    <span class="detail-label">Website</span>
                    <span class="detail-value">${user.website}</span>
                </div>
            </div>
            
            <div class="detail-item">
                <span class="detail-icon">🏢</span>
                <div class="detail-content">
                    <span class="detail-label">Company</span>
                    <span class="detail-value">${user.company.name}</span>
                </div>
            </div>
        </div>
    `;
    
    return card;
}

// Show loading state
function showLoading() {
    loadingSpinner.classList.remove('hidden');
    userContainer.classList.add('hidden');
    reloadBtn.disabled = true;
    reloadBtn.innerHTML = '<span class="btn-icon spinning">🔄</span>Loading...';
}

// Hide loading state
function hideLoading() {
    loadingSpinner.classList.add('hidden');
    userContainer.classList.remove('hidden');
    reloadBtn.disabled = false;
    reloadBtn.innerHTML = '<span class="btn-icon">🔄</span>Reload Data';
}

// Show error message
function showError(message) {
    errorMessage.classList.remove('hidden');
    errorText.textContent = message;
    userContainer.classList.add('hidden');
}

// Hide error message
function hideError() {
    errorMessage.classList.add('hidden');
}

// Clear user container
function clearUserContainer() {
    userContainer.innerHTML = '';
}

// Handle different types of errors
function handleError(error) {
    console.error('Error fetching user data:', error);
    
    let errorMsg = 'An unexpected error occurred.';
    
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
        errorMsg = 'Network error: Please check your internet connection and try again.';
    } else if (error.message.includes('HTTP error')) {
        errorMsg = `Server error: ${error.message}. Please try again later.`;
    } else if (error.message.includes('No user data')) {
        errorMsg = 'No user data available from the API.';
    } else {
        errorMsg = error.message || 'Failed to load user data.';
    }
    
    showError(errorMsg);
}

// Add some utility functions for better UX
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Debounced reload function to prevent rapid clicking
const debouncedReload = debounce(fetchUserData, 1000);
