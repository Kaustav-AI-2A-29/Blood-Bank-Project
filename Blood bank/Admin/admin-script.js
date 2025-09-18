document.addEventListener('DOMContentLoaded', () => {
    // --- UI Element Selectors ---
    const userList = document.getElementById('userList');
    const logoutBtn = document.getElementById('logoutBtn');
    const userName = document.getElementById('userName');
    const notification = document.getElementById('messageNotification');
    const mainContent = document.getElementById('mainContent');

    // --- Core Functions ---
    function showMessage(message, isError = false) {
        notification.textContent = message;
        notification.style.backgroundColor = isError ? '#ef4444' : '#22c55e';
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(-50%) translateY(0)';
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(-50%) translateY(-100%)';
        }, 3000);
    }

    function renderAdminDashboard() {
        // TODO: Get the logged-in admin's name from the backend
        const adminName = "Admin User";
        userName.textContent = `👋 Welcome back, ${adminName}!`;

        // This is where you will fetch data from your backend
        // Example: fetch('/api/users').then(res => res.json()).then(data => renderUsers(data));
        
        // The following line is a placeholder to show an empty list initially.
        // Remove this line once you implement the fetch call above.
        renderUsers([]);
        
        mainContent.style.display = 'block';
    }

    function renderUsers(users) {
        userList.innerHTML = '';
        if (!users || users.length === 0) {
            userList.innerHTML = '<p class="text-gray-500 text-center mt-4">No users found.</p>';
            return;
        }

        users.forEach(user => {
            let symbol = '';
            let roleDisplay = user.role.charAt(0).toUpperCase() + user.role.slice(1);
            if (user.role === 'donor') {
                symbol = `<span class="text-lg mr-2">🩸</span>`;
            } else if (user.role === 'hospital') {
                symbol = `<span class="text-lg mr-2">⚕️`;
            } else if (user.role === 'admin') {
                symbol = `<span class="text-lg mr-2">⚙️`;
            }

            const card = document.createElement('div');
            card.className = 'bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex justify-between items-center card-animation';
            card.innerHTML = `
                <div class="flex items-center">
                    ${symbol}
                    <div>
                        <p class="text-lg font-bold text-gray-800">${user.name}</p>
                        <p class="text-sm text-gray-600 capitalize">Role: ${roleDisplay}</p>
                    </div>
                </div>
                <div class="space-x-2">
                    <button class="bg-blue-500 text-white px-4 py-2 rounded-lg btn-hover-animation" onclick="showMessage('Editing user ${user.name}...')">Edit</button>
                    <button class="bg-red-500 text-white px-4 py-2 rounded-lg btn-hover-animation" onclick="showMessage('Deleting user ${user.name}...')">Delete</button>
                </div>
            `;
            userList.appendChild(card);
        });
    }

    // --- Event Listeners ---
    logoutBtn.addEventListener('click', () => {
        // TODO: Call backend logout API before redirecting
        window.location.href = 'index.html';
    });

    // --- Initialization ---
    function init() {
        // Hide content until it's ready to be displayed
        mainContent.style.display = 'none';
        renderAdminDashboard();
    }

    init();
});
