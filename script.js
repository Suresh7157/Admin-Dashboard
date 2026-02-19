// Data
const userData = [
    { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
    { id: 3, name: 'Mike Johnson', email: 'mike@example.com', role: 'Manager', status: 'Inactive' },
    { id: 4, name: 'Sarah Williams', email: 'sarah@example.com', role: 'User', status: 'Active' },
    { id: 5, name: 'Tom Brown', email: 'tom@example.com', role: 'Admin', status: 'Active' },
    { id: 6, name: 'Emily Davis', email: 'emily@example.com', role: 'User', status: 'Inactive' },
    { id: 7, name: 'David Wilson', email: 'david@example.com', role: 'Manager', status: 'Active' },
    { id: 8, name: 'Lisa Anderson', email: 'lisa@example.com', role: 'User', status: 'Active' },
    { id: 9, name: 'Chris Martin', email: 'chris@example.com', role: 'User', status: 'Active' },
    { id: 10, name: 'Anna Taylor', email: 'anna@example.com', role: 'Admin', status: 'Inactive' }
];

const activityData = [
    { icon: '👤', text: 'New user registered', time: '2 minutes ago', bg: 'rgba(79, 70, 229, 0.1)' },
    { icon: '💰', text: 'Payment received $450', time: '15 minutes ago', bg: 'rgba(16, 185, 129, 0.1)' },
    { icon: '📦', text: 'New order placed #1234', time: '1 hour ago', bg: 'rgba(245, 158, 11, 0.1)' },
    { icon: '⚠️', text: 'Server maintenance scheduled', time: '2 hours ago', bg: 'rgba(239, 68, 68, 0.1)' },
    { icon: '✅', text: 'Backup completed successfully', time: '3 hours ago', bg: 'rgba(16, 185, 129, 0.1)' }
];

// State
let currentPage = 1;
const itemsPerPage = 5;
let filteredData = [...userData];
let currentEditId = null;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    showLoadingSkeleton();
    setTimeout(() => {
        hideLoadingSkeleton();
        initializeApp();
    }, 1500);
});

function initializeApp() {
    loadTheme();
    animateCards();
    renderTable();
    renderActivity();
    drawLineChart();
    drawBarChart();
    attachEventListeners();
}

// Loading Skeleton
function showLoadingSkeleton() {
    document.getElementById('loadingSkeleton').classList.add('active');
}

function hideLoadingSkeleton() {
    document.getElementById('loadingSkeleton').classList.remove('active');
}

// Theme Toggle
function loadTheme() {
    const theme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', theme);
    updateThemeIcon(theme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

function updateThemeIcon(theme) {
    document.getElementById('themeToggle').textContent = theme === 'dark' ? '☀️' : '🌙';
}

// Animate Cards
function animateCards() {
    animateValue('totalUsers', 0, 2847, 1000);
    animateValue('totalRevenue', 0, 48392, 1000, '$');
    animateValue('totalOrders', 0, 1249, 1000);
    animateValue('growthRate', 0, 23.5, 1000, '', '%');
}

function animateValue(id, start, end, duration, prefix = '', suffix = '') {
    const element = document.getElementById(id);
    const range = end - start;
    const increment = range / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = prefix + Math.floor(current).toLocaleString() + suffix;
    }, 16);
}

// Sidebar Toggle
function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('overlay');
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');
}

// Navigation
function setActiveNav(link) {
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
    link.classList.add('active');
}

// Profile Dropdown
function toggleProfileMenu() {
    document.getElementById('profileMenu').classList.toggle('active');
}

// Table Rendering
function renderTable() {
    const tbody = document.getElementById('tableBody');
    const start = (currentPage - 1) * itemsPerPage;
    const end = start + itemsPerPage;
    const pageData = filteredData.slice(start, end);
    
    tbody.innerHTML = pageData.map(user => `
        <tr>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td><span class="status-badge ${user.status.toLowerCase()}">${user.status}</span></td>
            <td>
                <button class="action-btn btn-edit" onclick="editUser(${user.id})">Edit</button>
                <button class="action-btn btn-delete" onclick="deleteUser(${user.id})">Delete</button>
            </td>
        </tr>
    `).join('');
    
    renderPagination();
}

function renderPagination() {
    const totalPages = Math.ceil(filteredData.length / itemsPerPage);
    const pagination = document.getElementById('pagination');
    
    let html = '';
    if (currentPage > 1) {
        html += `<button class="page-btn" onclick="changePage(${currentPage - 1})">Previous</button>`;
    }
    
    for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="changePage(${i})">${i}</button>`;
    }
    
    if (currentPage < totalPages) {
        html += `<button class="page-btn" onclick="changePage(${currentPage + 1})">Next</button>`;
    }
    
    pagination.innerHTML = html;
}

function changePage(page) {
    currentPage = page;
    renderTable();
}

// Table Search
function filterTable(query) {
    filteredData = userData.filter(user => 
        user.name.toLowerCase().includes(query.toLowerCase()) ||
        user.email.toLowerCase().includes(query.toLowerCase()) ||
        user.role.toLowerCase().includes(query.toLowerCase())
    );
    currentPage = 1;
    renderTable();
}

// Edit User
function editUser(id) {
    const user = userData.find(u => u.id === id);
    if (!user) return;
    
    currentEditId = id;
    document.getElementById('editName').value = user.name;
    document.getElementById('editEmail').value = user.email;
    document.getElementById('editRole').value = user.role;
    document.getElementById('editStatus').value = user.status;
    
    openModal();
}

function saveUser() {
    if (!currentEditId) return;
    
    const user = userData.find(u => u.id === currentEditId);
    user.name = document.getElementById('editName').value;
    user.email = document.getElementById('editEmail').value;
    user.role = document.getElementById('editRole').value;
    user.status = document.getElementById('editStatus').value;
    
    renderTable();
    closeModal();
    showNotification('User updated successfully');
}

// Delete User
function deleteUser(id) {
    if (confirm('Are you sure you want to delete this user?')) {
        const index = userData.findIndex(u => u.id === id);
        userData.splice(index, 1);
        filteredData = [...userData];
        renderTable();
        showNotification('User deleted successfully');
    }
}

// Modal
function openModal() {
    document.getElementById('editModal').classList.add('active');
}

function closeModal() {
    document.getElementById('editModal').classList.remove('active');
    currentEditId = null;
}

// Notification
function showNotification(message) {
    const badge = document.getElementById('notificationBadge');
    let count = parseInt(badge.textContent);
    badge.textContent = count + 1;
}

// Activity Feed
function renderActivity() {
    const feed = document.getElementById('activityFeed');
    feed.innerHTML = activityData.map(activity => `
        <div class="activity-item">
            <div class="activity-icon" style="background: ${activity.bg}">${activity.icon}</div>
            <div class="activity-content">
                <p>${activity.text}</p>
                <span class="activity-time">${activity.time}</span>
            </div>
        </div>
    `).join('');
}

// Export CSV
function exportToCSV() {
    const headers = ['Name', 'Email', 'Role', 'Status'];
    const rows = filteredData.map(u => [u.name, u.email, u.role, u.status]);
    
    let csv = headers.join(',') + '\n';
    rows.forEach(row => {
        csv += row.join(',') + '\n';
    });
    
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'users.csv';
    a.click();
    window.URL.revokeObjectURL(url);
}

// Charts
function drawLineChart() {
    const canvas = document.getElementById('lineChart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = 250;
    
    const data = [30000, 35000, 32000, 40000, 45000, 48000];
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const max = Math.max(...data);
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    
    ctx.clearRect(0, 0, width, height);
    
    // Grid
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--border');
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(width - padding, y);
        ctx.stroke();
    }
    
    // Line
    ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary');
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - (value / max) * chartHeight;
        
        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });
    
    ctx.stroke();
    
    // Points
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--primary');
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - (value / max) * chartHeight;
        
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
    });
    
    // Labels
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary');
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    labels.forEach((label, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        ctx.fillText(label, x, height - 10);
    });
}

function drawBarChart() {
    const canvas = document.getElementById('barChart');
    const ctx = canvas.getContext('2d');
    const width = canvas.width = canvas.offsetWidth;
    const height = canvas.height = 250;
    
    const data = [450, 520, 480, 600, 650, 700];
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const max = Math.max(...data);
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const barWidth = chartWidth / data.length * 0.6;
    
    ctx.clearRect(0, 0, width, height);
    
    // Bars
    const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
    gradient.addColorStop(0, getComputedStyle(document.documentElement).getPropertyValue('--primary'));
    gradient.addColorStop(1, getComputedStyle(document.documentElement).getPropertyValue('--primary-dark'));
    
    data.forEach((value, index) => {
        const x = padding + (chartWidth / data.length) * index + (chartWidth / data.length - barWidth) / 2;
        const barHeight = (value / max) * chartHeight;
        const y = padding + chartHeight - barHeight;
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth, barHeight);
    });
    
    // Labels
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--text-secondary');
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    labels.forEach((label, index) => {
        const x = padding + (chartWidth / data.length) * index + chartWidth / data.length / 2;
        ctx.fillText(label, x, height - 10);
    });
}

// Event Listeners
function attachEventListeners() {
    document.getElementById('menuToggle').addEventListener('click', toggleSidebar);
    document.getElementById('closeSidebar').addEventListener('click', toggleSidebar);
    document.getElementById('overlay').addEventListener('click', toggleSidebar);
    
    document.getElementById('themeToggle').addEventListener('click', toggleTheme);
    
    document.getElementById('profileBtn').addEventListener('click', toggleProfileMenu);
    
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            setActiveNav(link);
        });
    });
    
    document.getElementById('tableSearch').addEventListener('input', (e) => {
        filterTable(e.target.value);
    });
    
    document.getElementById('exportBtn').addEventListener('click', exportToCSV);
    
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalCancel').addEventListener('click', closeModal);
    document.getElementById('modalSave').addEventListener('click', saveUser);
    
    document.getElementById('editModal').addEventListener('click', (e) => {
        if (e.target.id === 'editModal') closeModal();
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.profile-dropdown')) {
            document.getElementById('profileMenu').classList.remove('active');
        }
    });
    
    // Redraw charts on theme change
    const observer = new MutationObserver(() => {
        drawLineChart();
        drawBarChart();
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    
    // Responsive charts
    window.addEventListener('resize', () => {
        drawLineChart();
        drawBarChart();
    });
}
