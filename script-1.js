// Global variables
let currentUser = null;
let moodData = [];
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let isBreathingActive = false;
let breathingInterval = null;

// DOM elements
const loginBtn = document.getElementById('login-btn');
const loginModal = document.getElementById('login-modal');
const closeLogin = document.getElementById('close-login');
const getStartedBtn = document.getElementById('get-started-btn');
const learnMoreBtn = document.getElementById('learn-more-btn');
const dashboard = document.getElementById('dashboard');
const logoutBtn = document.getElementById('logout-btn');
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');

// Authentication elements
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Dashboard elements
const breathingBtn = document.getElementById('breathing-btn');
const meditationBtn = document.getElementById('meditation-btn');
const moodBtn = document.getElementById('mood-btn');
const breathingModal = document.getElementById('breathing-modal');
const closeBreathing = document.getElementById('close-breathing');
const startBreathing = document.getElementById('start-breathing');
const stopBreathing = document.getElementById('stop-breathing');
const breathingCircle = document.getElementById('breathing-circle');
const breathingText = document.getElementById('breathing-text');

// Study planner elements
const taskInput = document.getElementById('task-input');
const addTaskBtn = document.getElementById('add-task-btn');
const taskList = document.getElementById('task-list');

// Mood tracker elements
const moodBtns = document.querySelectorAll('.mood-btn');
const moodCanvas = document.getElementById('moodCanvas');

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadUserData();
    renderTasks();
    renderMoodChart();
});

function initializeApp() {
    // Check if user is already logged in
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showDashboard();
    }
}

function setupEventListeners() {
    // Navigation
    loginBtn.addEventListener('click', showLoginModal);
    closeLogin.addEventListener('click', hideLoginModal);
    getStartedBtn.addEventListener('click', showLoginModal);
    learnMoreBtn.addEventListener('click', scrollToFeatures);
    logoutBtn.addEventListener('click', logout);
    hamburger.addEventListener('click', toggleMobileMenu);

    // Modal close on outside click
    window.addEventListener('click', function(event) {
        if (event.target === loginModal) {
            hideLoginModal();
        }
        if (event.target === breathingModal) {
            hideBreathingModal();
        }
    });

    // Authentication
    loginForm.addEventListener('submit', handleLogin);
    signupForm.addEventListener('submit', handleSignup);
    tabBtns.forEach(btn => {
        btn.addEventListener('click', switchTab);
    });

    // Dashboard actions
    breathingBtn.addEventListener('click', showBreathingModal);
    meditationBtn.addEventListener('click', startMeditation);
    moodBtn.addEventListener('click', logMood);
    closeBreathing.addEventListener('click', hideBreathingModal);
    startBreathing.addEventListener('click', startBreathingExercise);
    stopBreathing.addEventListener('click', stopBreathingExercise);

    // Study planner
    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    // Mood tracker
    moodBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            selectMood(parseInt(this.dataset.mood));
        });
    });
}

// Navigation functions
function showLoginModal() {
    loginModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function hideLoginModal() {
    loginModal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showDashboard() {
    document.querySelector('.hero').style.display = 'none';
    document.querySelector('.features').style.display = 'none';
    document.querySelector('.navbar').style.display = 'none';
    dashboard.classList.remove('hidden');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    location.reload();
}

function toggleMobileMenu() {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
}

function scrollToFeatures() {
    document.querySelector('.features').scrollIntoView({ behavior: 'smooth' });
}

// Authentication functions
function switchTab(event) {
    const tabName = event.target.dataset.tab;
    
    // Update tab buttons
    tabBtns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    // Update tab content
    tabContents.forEach(content => content.classList.remove('active'));
    document.getElementById(tabName + '-tab').classList.add('active');
}

function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    // Simple validation (in real app, this would be server-side)
    if (email && password) {
        currentUser = {
            email: email,
            name: email.split('@')[0],
            loginTime: new Date().toISOString()
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        hideLoginModal();
        showDashboard();
        showNotification('Login successful!', 'success');
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

function handleSignup(event) {
    event.preventDefault();
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }
    
    if (name && email && password) {
        currentUser = {
            name: name,
            email: email,
            signupTime: new Date().toISOString()
        };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        hideLoginModal();
        showDashboard();
        showNotification('Account created successfully!', 'success');
    } else {
        showNotification('Please fill in all fields', 'error');
    }
}

// Google Authentication (placeholder - requires actual Google OAuth setup)
function handleCredentialResponse(response) {
    // This would handle the Google OAuth response
    // For now, we'll simulate a successful login
    currentUser = {
        name: 'Google User',
        email: 'user@gmail.com',
        loginTime: new Date().toISOString(),
        provider: 'google'
    };
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    hideLoginModal();
    showDashboard();
    showNotification('Google login successful!', 'success');
}

// Dashboard functions
function startMeditation() {
    showNotification('Starting 5-minute meditation session...', 'info');
    // In a real app, this would start a meditation timer/audio
    setTimeout(() => {
        showNotification('Meditation session completed!', 'success');
    }, 300000); // 5 minutes
}

function logMood() {
    showNotification('Please select your current mood above', 'info');
}

function selectMood(mood) {
    // Remove previous selection
    moodBtns.forEach(btn => btn.classList.remove('selected'));
    
    // Add selection to clicked button
    event.target.classList.add('selected');
    
    // Save mood data
    const moodEntry = {
        date: new Date().toISOString().split('T')[0],
        mood: mood,
        timestamp: new Date().toISOString()
    };
    
    moodData.push(moodEntry);
    localStorage.setItem('moodData', JSON.stringify(moodData));
    
    // Update chart
    renderMoodChart();
    
    showNotification('Mood logged successfully!', 'success');
}

// Breathing exercise functions
function showBreathingModal() {
    breathingModal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function hideBreathingModal() {
    breathingModal.style.display = 'none';
    document.body.style.overflow = 'auto';
    stopBreathingExercise();
}

function startBreathingExercise() {
    if (isBreathingActive) return;
    
    isBreathingActive = true;
    startBreathing.disabled = true;
    stopBreathing.disabled = false;
    
    let phase = 'inhale';
    let count = 0;
    
    breathingText.textContent = 'Breathe In';
    breathingCircle.classList.add('inhale');
    
    breathingInterval = setInterval(() => {
        count++;
        
        if (phase === 'inhale' && count >= 4) {
            phase = 'hold';
            breathingText.textContent = 'Hold';
            breathingCircle.classList.remove('inhale');
            breathingCircle.classList.add('exhale');
            count = 0;
        } else if (phase === 'hold' && count >= 4) {
            phase = 'exhale';
            breathingText.textContent = 'Breathe Out';
            count = 0;
        } else if (phase === 'exhale' && count >= 4) {
            phase = 'inhale';
            breathingText.textContent = 'Breathe In';
            breathingCircle.classList.remove('exhale');
            breathingCircle.classList.add('inhale');
            count = 0;
        }
    }, 1000);
}

function stopBreathingExercise() {
    isBreathingActive = false;
    startBreathing.disabled = false;
    stopBreathing.disabled = true;
    
    if (breathingInterval) {
        clearInterval(breathingInterval);
        breathingInterval = null;
    }
    
    breathingText.textContent = 'Click Start';
    breathingCircle.classList.remove('inhale', 'exhale');
}

// Study planner functions
function addTask() {
    const taskText = taskInput.value.trim();
    if (!taskText) return;
    
    const task = {
        id: Date.now(),
        text: taskText,
        completed: false,
        createdAt: new Date().toISOString()
    };
    
    tasks.push(task);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    taskInput.value = '';
    renderTasks();
    showNotification('Task added successfully!', 'success');
}

function toggleTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = !task.completed;
        localStorage.setItem('tasks', JSON.stringify(tasks));
        renderTasks();
    }
}

function deleteTask(id) {
    tasks = tasks.filter(t => t.id !== id);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    renderTasks();
    showNotification('Task deleted', 'info');
}

function renderTasks() {
    taskList.innerHTML = '';
    
    if (tasks.length === 0) {
        taskList.innerHTML = '<li style="text-align: center; color: #c8e6c9; padding: 20px;">No tasks yet. Add one above!</li>';
        return;
    }
    
    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <span onclick="toggleTask(${task.id})" style="cursor: pointer; flex: 1;">${task.text}</span>
            <div class="task-actions">
                <button onclick="toggleTask(${task.id})" title="Toggle completion">
                    <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i>
                </button>
                <button onclick="deleteTask(${task.id})" title="Delete task">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

// Mood chart functions
function renderMoodChart() {
    const ctx = moodCanvas.getContext('2d');
    const canvas = moodCanvas;
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    if (moodData.length === 0) {
        ctx.fillStyle = '#c8e6c9';
        ctx.font = '14px Inter';
        ctx.textAlign = 'center';
        ctx.fillText('No mood data yet', canvas.width / 2, canvas.height / 2);
        return;
    }
    
    // Get last 7 days of data
    const last7Days = getLast7Days();
    const moodValues = last7Days.map(day => {
        const dayData = moodData.filter(entry => entry.date === day);
        return dayData.length > 0 ? dayData[dayData.length - 1].mood : null;
    });
    
    // Draw chart
    const padding = 40;
    const chartWidth = canvas.width - 2 * padding;
    const chartHeight = canvas.height - 2 * padding;
    const stepX = chartWidth / 6;
    
    ctx.strokeStyle = '#4caf50';
    ctx.lineWidth = 3;
    ctx.beginPath();
    
    let firstPoint = true;
    moodValues.forEach((mood, index) => {
        if (mood !== null) {
            const x = padding + index * stepX;
            const y = padding + (5 - mood) * (chartHeight / 4);
            
            if (firstPoint) {
                ctx.moveTo(x, y);
                firstPoint = false;
            } else {
                ctx.lineTo(x, y);
            }
        }
    });
    
    ctx.stroke();
    
    // Draw points
    ctx.fillStyle = '#81c784';
    moodValues.forEach((mood, index) => {
        if (mood !== null) {
            const x = padding + index * stepX;
            const y = padding + (5 - mood) * (chartHeight / 4);
            
            ctx.beginPath();
            ctx.arc(x, y, 5, 0, 2 * Math.PI);
            ctx.fill();
        }
    });
    
    // Draw labels
    ctx.fillStyle = '#c8e6c9';
    ctx.font = '12px Inter';
    ctx.textAlign = 'center';
    
    last7Days.forEach((day, index) => {
        const x = padding + index * stepX;
        ctx.fillText(day.split('-')[2], x, canvas.height - 10);
    });
}

function getLast7Days() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        days.push(date.toISOString().split('T')[0]);
    }
    return days;
}

// Utility functions
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Style the notification
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 10px;
        color: white;
        font-weight: 500;
        z-index: 3000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
        max-width: 300px;
        word-wrap: break-word;
    `;
    
    // Set background color based on type
    const colors = {
        success: '#4caf50',
        error: '#f44336',
        info: '#2196f3',
        warning: '#ff9800'
    };
    notification.style.backgroundColor = colors[type] || colors.info;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function loadUserData() {
    const savedMoodData = localStorage.getItem('moodData');
    if (savedMoodData) {
        moodData = JSON.parse(savedMoodData);
    }
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add some sample data for demonstration
if (moodData.length === 0) {
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        moodData.push({
            date: date.toISOString().split('T')[0],
            mood: Math.floor(Math.random() * 5) + 1,
            timestamp: date.toISOString()
        });
    }
    localStorage.setItem('moodData', JSON.stringify(moodData));
}

// Initialize mood chart on load
setTimeout(() => {
    renderMoodChart();
}, 100);
