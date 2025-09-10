// This file contains the frontend JavaScript code that handles user interactions, dynamic content updates, and communicates with the backend API.

document.addEventListener('DOMContentLoaded', () => {
    const generateButton = document.getElementById('generate');
    const notesTextarea = document.getElementById('notes');
    const flashcardsContainer = document.getElementById('flashcards');
    const loadFlashcardsButton = document.getElementById('loadFlashcards');
    const savedFlashcardsContainer = document.getElementById('savedFlashcards');
    const courseForm = document.getElementById('courseForm');
    const marketForm = document.getElementById('marketForm');
    const courseList = document.getElementById('courseList');
    const marketList = document.getElementById('marketList');
    const userStatus = document.getElementById('userStatus');
    const registerForm = document.getElementById('registerForm');
    const loginForm = document.getElementById('loginForm');

    generateButton.addEventListener('click', () => {
        const notes = notesTextarea.value;
        // Call function to generate flashcards from notes
        generateFlashcards(notes);
    });

    loadFlashcardsButton.addEventListener('click', loadSavedFlashcards);

    courseForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('courseTitle').value;
        const description = document.getElementById('courseDesc').value;
        const price = document.getElementById('coursePrice').value;
        uploadCourse(title, description, price);
    });

    marketForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const productName = document.getElementById('productName').value;
        const productDesc = document.getElementById('productDesc').value;
        const productPrice = document.getElementById('productPrice').value;
        uploadToMarketplace(productName, productDesc, productPrice);
    });

    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('regUsername').value;
        const password = document.getElementById('regPassword').value;
        const email = document.getElementById('regEmail').value;
        const role = document.getElementById('regRole').value;
        registerUser(username, password, email, role);
    });

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value;
        const password = document.getElementById('loginPassword').value;
        loginUser(username, password);
    });

    function generateFlashcards(notes) {
        // Logic to generate flashcards from notes
        // This is a placeholder for the actual implementation
        flashcardsContainer.innerHTML = ''; // Clear previous flashcards
        for (let i = 0; i < 5; i++) {
            const flashcard = document.createElement('div');
            flashcard.className = 'flashcard';
            flashcard.innerHTML = `<div class="flashcard-content">Flashcard ${i + 1}: ${notes}</div>`;
            flashcardsContainer.appendChild(flashcard);
        }
    }

    function loadSavedFlashcards() {
        // Logic to load saved flashcards
        // This is a placeholder for the actual implementation
        savedFlashcardsContainer.innerHTML = '<p>Loading saved flashcards...</p>';
    }

    function uploadCourse(title, description, price) {
        // Logic to upload course to the backend
        // This is a placeholder for the actual implementation
        const courseItem = document.createElement('div');
        courseItem.className = 'course';
        courseItem.innerHTML = `<strong>${title}</strong><p>${description}</p><p>Price: $${price}</p>`;
        courseList.appendChild(courseItem);
    }

    function uploadToMarketplace(productName, productDesc, productPrice) {
        // Logic to upload product to the marketplace
        // This is a placeholder for the actual implementation
        const marketItem = document.createElement('div');
        marketItem.className = 'market-item';
        marketItem.innerHTML = `<strong>${productName}</strong><p>${productDesc}</p><p>Price: $${productPrice}</p>`;
        marketList.appendChild(marketItem);
    }

    function registerUser(username, password, email, role) {
        // Logic to register user
        // This is a placeholder for the actual implementation
        userStatus.innerHTML = `<p>User ${username} registered successfully!</p>`;
    }

    function loginUser(username, password) {
        // Logic to login user
        // This is a placeholder for the actual implementation
        userStatus.innerHTML = `<p>User ${username} logged in successfully!</p>`;
    }
});