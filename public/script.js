const API_URL = 'https://jsonplaceholder.typicode.com/users';
const container = document.getElementById('cards-container');
const loadingIndicator = document.getElementById('loading');
const errorMsg = document.getElementById('error-msg');
const refreshBtn = document.getElementById('refresh-btn');

async function fetchData() {
    container.innerHTML = '';
    errorMsg.classList.add('hidden');
    loadingIndicator.classList.remove('hidden');

    try {
        const response = await fetch(API_URL);
        
        if (!response.ok) {
            throw new Error(`Server Error: ${response.status}`);
        }

        const users = await response.json();

        loadingIndicator.classList.add('hidden');
        
        users.forEach(user => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Company:</strong> ${user.company.name}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            `;
            container.appendChild(card);
        });
    } catch (error) {
        loadingIndicator.classList.add('hidden');
        errorMsg.textContent = `Failed to load data: ${error.message}`;
        errorMsg.classList.remove('hidden');
    }
}
refreshBtn.addEventListener('click', fetchData);
window.addEventListener('DOMContentLoaded', fetchData)