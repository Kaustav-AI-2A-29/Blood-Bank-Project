document.addEventListener('DOMContentLoaded', () => {
    // --- UI Element Selectors ---
    const requestList = document.getElementById('requestList');
    const editProfileBtn = document.getElementById('editProfileBtn');
    const editProfileModal = document.getElementById('editProfileModal');
    const editProfileForm = document.getElementById('editProfileForm');
    const cancelEditBtn = document.getElementById('cancelEditBtn');
    const logoutBtn = document.getElementById('logoutBtn');
    const userName = document.getElementById('userName');
    const notification = document.getElementById('messageNotification');

    // --- Core Functions ---
    function showMessage(message) {
        notification.textContent = message;
        notification.style.opacity = '1';
        notification.style.transform = 'translateX(-50%) translateY(0)';
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(-50%) translateY(-100%)';
        }, 3000);
    }

    function renderDonorProfile(user) {
        if (!user) {
            userName.textContent = "Welcome, Donor!";
            document.getElementById('profileName').textContent = "Profile Not Found";
            document.getElementById('profileBloodGroup').lastElementChild.textContent = "N/A";
            document.getElementById('profileAge').textContent = "N/A";
            document.getElementById('profileLocation').textContent = "N/A";
            document.getElementById('profileContact').textContent = "N/A";
            document.getElementById('profileLastDonation').textContent = "N/A";
            return;
        }
        userName.textContent = `👋 Welcome back, ${user.name}!`;
        document.getElementById('profileName').textContent = user.name || 'N/A';
        document.getElementById('profileBloodGroup').lastElementChild.textContent = user.bloodGroup || 'N/A';
        document.getElementById('profileAge').textContent = user.age ? `${user.age} years` : 'N/A';
        document.getElementById('profileLocation').textContent = user.location || 'N/A';
        document.getElementById('profileContact').textContent = user.contact || 'N/A';
        document.getElementById('profileLastDonation').textContent = user.lastDonation || 'N/A';
    }

    function renderRequests(requests) {
        requestList.innerHTML = '';
        if (!requests || requests.length === 0) {
            requestList.innerHTML = '<p class="text-gray-500 text-center mt-4">No active requests for your blood type at this time.</p>';
            return;
        }
        requests.forEach(req => {
            const card = document.createElement('div');
            card.className = 'bg-white p-4 rounded-xl shadow-sm border border-gray-200 card-animation';
            const urgencyClass = req.urgent ? 'bg-red-500' : 'bg-gray-400';
            card.innerHTML = `
                <div class="flex justify-between items-center mb-2">
                    <h4 class="text-lg font-bold text-gray-800">${req.hospital}</h4>
                    <span class="px-3 py-1 text-white font-semibold text-xs rounded-full ${urgencyClass}">Urgent</span>
                </div>
                <p class="text-gray-600"><span class="font-semibold">Blood Group:</span> ${req.bloodGroup}</p>
                <p class="text-gray-600"><span class="font-semibold">Quantity:</span> ${req.quantity}</p>
                <p class="text-gray-600"><span class="font-semibold">Location:</span> ${req.location}</p>
            `;
            requestList.appendChild(card);
        });
    }

    // --- Event Listeners ---
    logoutBtn.addEventListener('click', () => {
        // TODO: Call backend logout API before redirecting
        window.location.href = 'index.html';
    });
    
    editProfileBtn.addEventListener('click', () => {
        // TODO: Populate modal with current user data from backend
        editProfileModal.classList.add('active');
    });

    cancelEditBtn.addEventListener('click', () => { editProfileModal.classList.remove('active'); });

    editProfileForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // TODO: Send updated user data to backend via fetch or API call
        const updatedUser = {
            name: document.getElementById('editName').value,
            age: document.getElementById('editAge').value,
            bloodGroup: document.getElementById('editBloodGroup').value,
            location: document.getElementById('editLocation').value,
            contact: document.getElementById('editContact').value
        };
        showMessage("Profile update submitted! Waiting for backend response...");
        editProfileModal.classList.remove('active');
    });

    document.getElementById('donateBtn').addEventListener('click', () => showMessage('Redirecting to donate blood page...'));
    document.getElementById('requestBtn').addEventListener('click', () => showMessage('Redirecting to request blood page...'));
    
    // --- Initial Load ---
    // TODO: On page load, fetch user data and requests from the backend
    // and call renderDonorProfile and renderRequests with the fetched data.
    renderDonorProfile(null);
    renderRequests(null);
});
