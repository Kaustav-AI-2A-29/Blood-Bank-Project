document.addEventListener('DOMContentLoaded', () => {
    // --- UI Element Selectors ---
    const requestList = document.getElementById('requestList');
    const logoutBtn = document.getElementById('logoutBtn');
    const userName = document.getElementById('userName');
    const notification = document.getElementById('messageNotification');
    const createRequestBtn = document.getElementById('createRequestBtn');
    const createRequestModal = document.getElementById('createRequestModal');
    const createRequestForm = document.getElementById('createRequestForm');
    const cancelRequestBtn = document.getElementById('cancelRequestBtn');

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

    function renderHospitalDashboard() {
        // TODO: Get the logged-in hospital's name from the backend
        const hospitalName = "City Hospital"; 
        userName.textContent = `👋 Welcome back, ${hospitalName}!`;
        // TODO: Fetch the hospital's specific requests from the backend and call renderRequests
        renderRequests([]); 
    }

    function renderRequests(requests) {
        requestList.innerHTML = '';
        if (!requests || requests.length === 0) {
            requestList.innerHTML = '<p class="text-gray-500 text-center mt-4">You have no active blood requests at this time.</p>';
            return;
        }
        // TODO: Map over the requests and create the card HTML for each one
        requests.forEach(req => {
            const card = document.createElement('div');
            card.className = 'bg-white p-4 rounded-xl shadow-sm border border-gray-200 card-animation';
            card.innerHTML = `
                <div class="flex justify-between items-center mb-2">
                    <h4 class="text-lg font-bold text-gray-800">${req.bloodGroup} needed</h4>
                    <span class="px-3 py-1 text-white font-semibold text-xs rounded-full bg-red-500">Urgent</span>
                </div>
                <p class="text-gray-600"><span class="font-semibold">Quantity:</span> ${req.quantity}</p>
                <p class="text-gray-600"><span class="font-semibold">Status:</span> Pending</p>
            `;
            requestList.appendChild(card);
        });
    }

    // --- Event Listeners ---
    logoutBtn.addEventListener('click', () => {
        // TODO: Call backend logout API before redirecting
        window.location.href = 'index.html';
    });
    
    createRequestBtn.addEventListener('click', () => {
        createRequestModal.classList.add('active');
    });

    cancelRequestBtn.addEventListener('click', () => { createRequestModal.classList.remove('active'); });

    createRequestForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newRequest = {
            bloodGroup: document.getElementById('requestBloodGroup').value,
            quantity: document.getElementById('requestQuantity').value,
            location: document.getElementById('requestLocation').value,
            hospital: "City Hospital" // This would be dynamic from backend
        };
        // TODO: Send newRequest to backend via fetch or API call
        showMessage("Blood request submitted! Waiting for backend response...");
        createRequestModal.classList.remove('active');
        createRequestForm.reset();
    });

    // --- Initial Load ---
    renderHospitalDashboard();
});
