// Login function
function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  if (username && password) {
    // Add loading state
    const loginBtn = document.querySelector('.login-btn');
    const originalText = loginBtn.innerHTML;
    loginBtn.innerHTML = 'Logging in...';
    loginBtn.disabled = true;
    
    // Simulate login process
    setTimeout(() => {
      // Store user session
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('currentUser', JSON.stringify({
        username: username,
        loginTime: new Date().toISOString()
      }));
      
      // Switch to dashboard
      document.getElementById('loginPage').style.display = 'none';
      document.getElementById('dashboard').style.display = 'block';
      document.body.style.background = '#f5f5f5';
      document.body.style.justifyContent = 'flex-start';
      document.body.style.alignItems = 'flex-start';
      document.body.style.height = 'auto';
      document.body.style.minHeight = '100vh';
      
      // Initialize the default view
      if (typeof showSection === 'function') {
        showSection('dashboardOverview');
      }
      
      // Reset button state (in case of future use)
      loginBtn.innerHTML = originalText;
      loginBtn.disabled = false;
      
    }, 1000);
  } else {
    alert('Please enter both username and password');
  }
}

// Logout function
function logout() {
  // Reset form fields
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
  if (document.getElementById('remember')) {
    document.getElementById('remember').checked = false;
  }
  
  // Switch views
  document.getElementById('dashboard').style.display = 'none';
  document.getElementById('loginPage').style.display = 'block';
  
  // Reset body styles
  document.body.style.background = '#03663d4b';
  document.body.style.justifyContent = 'center';
  document.body.style.alignItems = 'center';
  document.body.style.height = '100vh';
  
  // Hide logout modal if exists
  const logoutModal = document.getElementById('logoutModal');
  if (logoutModal) {
    logoutModal.style.display = 'none';
  }
  
  // Clear storage
  localStorage.removeItem('isAuthenticated');
  localStorage.removeItem('userToken');
  localStorage.removeItem('userData');
  localStorage.removeItem('currentUser');
  
  console.log('User logged out successfully');
}

// Check authentication on page load
function checkAuth() {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  
  if (isAuthenticated) {
    // User is logged in, show dashboard
    document.getElementById('loginPage').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
    document.body.style.background = '#f5f5f5';
    document.body.style.justifyContent = 'flex-start';
    document.body.style.alignItems = 'flex-start';
    document.body.style.height = 'auto';
    document.body.style.minHeight = '100vh';
    
    if (typeof showSection === 'function') {
      showSection('dashboardOverview');
    }
  } else {
    // User is not logged in, show login page
    document.getElementById('loginPage').style.display = 'block';
    document.getElementById('dashboard').style.display = 'none';
    document.body.style.background = '#03663d4b';
    document.body.style.justifyContent = 'center';
    document.body.style.alignItems = 'center';
    document.body.style.height = '100vh';
  }
}

// Enhanced logout with confirmation
function logoutWithConfirmation() {
  if (confirm('Are you sure you want to logout?')) {
    logout();
  }
}

// Initialize authentication check when page loads
document.addEventListener('DOMContentLoaded', function() {
  checkAuth();
  
  // Add enter key support for login
  const passwordField = document.getElementById('password');
  if (passwordField) {
    passwordField.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        login();
      }
    });
  }
  
  const usernameField = document.getElementById('username');
  if (usernameField) {
    usernameField.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        login();
      }
    });
  }
});

// Navigation function
function showSection(sectionId) {
  // Hide all sections
  const sections = ['dashboardOverview', 'userManagementView', 'activityMonitoringView', 'deviceMonitoringView', 'alerts&notificationsView', 'feedback&supportView', 'settingsView'];
  sections.forEach(id => {
    const element = document.getElementById(id);
    if (element) element.style.display = 'none';
  });
  
  // Show the selected section
  const activeSection = document.getElementById(sectionId);
  if (activeSection) {
    activeSection.style.display = 'block';
    
    // Update page title and description
    const title = document.querySelector('.dashboard-content h2');
    const description = document.querySelector('.dashboard-content p');
    
    switch(sectionId) {
      case 'dashboardOverview':
        if (title) title.textContent = 'Dashboard Overview';
        if (description) description.textContent = 'Welcome back! Here\'s what\'s happening in your system today.';
        break;
      case 'userManagementView':
        if (title) title.textContent = 'User Management';
        if (description) description.textContent = 'Manage and monitor all system users';
        initUserManagement();
        break;
      case 'activityMonitoringView':
        if (title) title.textContent = 'Activity Monitoring';
        if (description) description.textContent = 'Monitor user sessions, activity logs and usage patterns';
        initActivityMonitoring();
        break;
      case 'deviceMonitoringView':
        if (title) title.textContent = 'Device Monitoring';
        if (description) description.textContent = 'Monitor user detecting potential issues, and enhancing security';
        initDeviceMonitoring();
        break;
      case 'alertsNotificationsView':
        if (title) title.textContent = 'Alerts & Notifications';
        if (description) description.textContent = 'Monitor and manage user imporant information alerts';
        initAlertsNotifications();
        break;
      case 'feedbackSupportView':
        if (title) title.textContent = 'Feddback & Support';
        if (description) description.textContent = 'Manage and respond to user-submitted feedback and bug reports';
        initFeedbackSupport();
        break;
      case 'settingsView':
        if (title) title.textContent = 'Settings';
        if (description) description.textContent = 'Manage system roles, permissions, and application settings';
        initSettings();
        break;
    }
  }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  // Dark mode functionality
  const darkModeToggle = document.getElementById('darkModeToggle');
  const body = document.body;
  
  if (localStorage.getItem('darkMode') === 'enabled') {
    body.classList.add('dark-mode');
    if (darkModeToggle) darkModeToggle.checked = true;
  }
  
  if (darkModeToggle) {
    darkModeToggle.addEventListener('change', function() {
      if (this.checked) {
        body.classList.add('dark-mode');
        localStorage.setItem('darkMode', 'enabled');
      } else {
        body.classList.remove('dark-mode');
        localStorage.setItem('darkMode', null);
      }
    });
  }
  
  // Navigation setup
  const navLinks = document.querySelectorAll('.sidebar a[data-section]');
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const sectionId = this.getAttribute('data-section');
      showSection(sectionId);
    });
  });

  // Logout modal functionality - UPDATED
  const logoutBtn = document.getElementById('logoutBtn');
  const logoutModal = document.getElementById('logoutModal');
  const closeModal = document.querySelector('.close');
  const cancelLogout = document.getElementById('cancelLogout');
  const confirmLogout = document.getElementById('confirmLogout');
  
  if (logoutBtn && logoutModal) {
    logoutBtn.addEventListener('click', function(e) {
      e.preventDefault();
      logoutModal.style.display = 'block';
    });
  }
  
  if (closeModal && logoutModal) {
    closeModal.addEventListener('click', function() {
      logoutModal.style.display = 'none';
    });
  }
  
  if (cancelLogout && logoutModal) {
    cancelLogout.addEventListener('click', function() {
      logoutModal.style.display = 'none';
    });
  }
  
  if (confirmLogout) {
    confirmLogout.addEventListener('click', function() {
      // Call the logout function (the one that doesn't redirect)
      logout();
    });
  }
  
  // Close modal when clicking outside
  window.addEventListener('click', function(event) {
    const logoutModal = document.getElementById('logoutModal');
    const addUserModal = document.getElementById('addUserModal');
    
    if (event.target == logoutModal) logoutModal.style.display = 'none';
    if (event.target == addUserModal) addUserModal.style.display = 'none';
  });
  
  // Add User Form submission
  const addUserForm = document.getElementById('addUserForm');
  if (addUserForm) {
    addUserForm.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('User added successfully!');
      document.getElementById('addUserModal').style.display = 'none';
      this.reset();
    });
  }
});



// Add to your showSection function
function showSection(sectionId) {
    // Hide all sections
    const sections = ['dashboardOverview', 'userManagementView', 'activityMonitoringView', 
                     'alertsNotificationsView', 'feedbackSupportView', 'settingsView'];
    sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.style.display = 'none';
    });
    
    // Show the selected section
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.style.display = 'block';
        
        // Initialize specific section functionality
        switch(sectionId) {
            case 'feedbackSupportView':
                initFeedbackSupport();
                break;
            // Other cases...
        }
    }
}




// Dashboard functionality
function initDashboard() {
    console.log('Initializing Dashboard');
    
    // Initialize navigation
    initNavigation();
    
    // Initialize dashboard components
    initDashboardComponents();
    
    // Load dashboard data
    loadDashboardData();
    
    // Initialize real-time updates
    startRealTimeUpdates();
    
    // Initialize search functionality
    initSearch();
    
    // Initialize dark mode toggle
    initDarkModeToggle();
    
    // Initialize logout functionality
    initLogout();
}

// Initialize navigation between pages
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Get target view
            const targetView = this.getAttribute('data-target');
            
            // Show the target view
            if (targetView && typeof showSection === 'function') {
                showSection(targetView);
            }
        });
    });
}

// Initialize dashboard components
function initDashboardComponents() {
    // Initialize time filters
    initTimeFilters();
    
    // Initialize alert buttons
    initAlertButtons();
    
    // Initialize view all links
    initViewAllLinks();
}

// Load dashboard data
function loadDashboardData() {
    // Mock data - in real app, this would come from API
    const dashboardData = {
        totalUsers: 1248,
        activeDevices: 879,
        activeSessions: 342,
        alerts: 7,
        systemHealth: 98.7,
        userGrowth: 4.2,
        deviceGrowth: 2.8,
        sessionGrowth: -1.3
    };
    
    // Update dashboard metrics
    updateDashboardMetrics(dashboardData);
    
    // Update recent activities
    updateRecentActivities();
    
    // Update system health
    updateSystemHealth(dashboardData.systemHealth);
    
    // Save to localStorage for persistence
    localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
}

// Update dashboard metrics
function updateDashboardMetrics(data) {
    // Update stats cards
    const statsData = {
        'TOTAL USERS': { value: data.totalUsers, trend: data.userGrowth },
        'ACTIVE DEVICES': { value: data.activeDevices, trend: data.deviceGrowth },
        'ACTIVE SESSIONS': { value: data.activeSessions, trend: data.sessionGrowth },
        'ALERTS': { value: data.alerts, trend: 0 }
    };
    
    // Update each card
    document.querySelectorAll('.card').forEach(card => {
        const title = card.querySelector('h3').textContent;
        const statData = statsData[title];
        
        if (statData) {
            // Update stat number
            const statElement = card.querySelector('.stat');
            if (statElement) {
                statElement.textContent = statData.value.toLocaleString();
            }
            
            // Update trend
            const trendElement = card.querySelector('.trend');
            if (trendElement) {
                if (statData.trend > 0) {
                    trendElement.className = 'trend up';
                    trendElement.innerHTML = `<i class="fas fa-arrow-up"></i> ${Math.abs(statData.trend)}% since last week`;
                } else if (statData.trend < 0) {
                    trendElement.className = 'trend down';
                    trendElement.innerHTML = `<i class="fas fa-arrow-down"></i> ${Math.abs(statData.trend)}% since last week`;
                } else {
                    trendElement.className = 'trend neutral';
                    trendElement.textContent = 'No change since yesterday';
                }
            }
        }
    });
}

// Update recent activities
function updateRecentActivities() {
    const activities = [
        {
            name: 'Emma Wilson',
            time: '2 mins ago',
            action: 'Updated profile information',
            avatar: 'images/user1.jpg'
        },
        {
            name: 'Marcus Chen',
            time: '15 mins ago',
            action: 'Changed password',
            avatar: 'images/user2.png'
        },
        {
            name: 'Sophia Rodriguez',
            time: '42 mins ago',
            action: 'Uploaded new document',
            avatar: 'images/user3.png'
        },
        {
            name: 'James Thompson',
            time: '1 hour ago',
            action: 'Modified access permissions',
            avatar: 'images/user1.jpg'
        }
    ];
    
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        activityList.innerHTML = activities.map(activity => `
            <li class="activity-item">
                <div class="activity-profile">
                    <img src="${activity.avatar}" alt="${activity.name}" class="user-avatar" onerror="this.src='images/admin.png'">
                </div>
                <div class="activity-content">
                    <div class="activity-header">
                        <div class="activity-user">${activity.name}</div>
                        <div class="activity-time">${activity.time}</div>
                    </div>
                    <div class="activity-desc">${activity.action}</div>
                </div>
            </li>
        `).join('');
    }
}

// Update system health
function updateSystemHealth(healthScore) {
    const healthElement = document.querySelector('.health-score');
    const statusElement = document.querySelector('.health-status');
    
    if (healthElement) {
        healthElement.textContent = `${healthScore}%`;
    }
    
    if (statusElement) {
        if (healthScore >= 95) {
            statusElement.innerHTML = '<i class="fas fa-check-circle"></i> Optimal - All systems normal';
            statusElement.style.color = '#10b981';
        } else if (healthScore >= 85) {
            statusElement.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Good - Minor issues detected';
            statusElement.style.color = '#f59e0b';
        } else {
            statusElement.innerHTML = '<i class="fas fa-times-circle"></i> Attention required - System issues';
            statusElement.style.color = '#ef4444';
        }
    }
}

// Initialize time filters
function initTimeFilters() {
    const timeFilters = document.querySelectorAll('.time-filter');
    
    timeFilters.forEach(filter => {
        filter.addEventListener('click', function() {
            // Remove active class from all filters
            timeFilters.forEach(f => f.classList.remove('active'));
            
            // Add active class to clicked filter
            this.classList.add('active');
            
            // Update chart based on selected time filter
            const timeRange = this.textContent.toLowerCase();
            updateChartData(timeRange);
        });
    });
}

// Update chart data based on time range
function updateChartData(timeRange) {
    console.log(`Updating chart data for: ${timeRange}`);
    
    // In a real app, this would fetch new data from API
    // For now, just show a notification
    showNotification(`Chart updated for ${timeRange} view`, 'info');
}

// Initialize alert buttons
function initAlertButtons() {
    // Investigate buttons
    document.querySelectorAll('.btn-investigate').forEach(btn => {
        btn.addEventListener('click', function() {
            const alertItem = this.closest('.alert-item');
            const alertTitle = alertItem.querySelector('.alert-title').textContent;
            showNotification(`Investigating: ${alertTitle}`, 'info');
            
            // Mark as investigating
            alertItem.style.opacity = '0.7';
            this.textContent = 'Investigating...';
            this.disabled = true;
        });
    });
    
    // Dismiss buttons
    document.querySelectorAll('.btn-dismiss').forEach(btn => {
        btn.addEventListener('click', function() {
            const alertItem = this.closest('.alert-item');
            alertItem.style.animation = 'fadeOut 0.3s ease';
            
            setTimeout(() => {
                alertItem.remove();
                updateAlertCount();
            }, 300);
        });
    });
    
    // Update buttons
    document.querySelectorAll('.btn-update').forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Starting system update...', 'warning');
            
            // Simulate update process
            setTimeout(() => {
                showNotification('System update completed successfully!', 'success');
                const alertItem = this.closest('.alert-item');
                alertItem.remove();
                updateAlertCount();
            }, 3000);
        });
    });
}

// Update alert count
function updateAlertCount() {
    const currentAlerts = document.querySelectorAll('.alert-item').length;
    const alertStat = document.querySelector('.card:last-child .stat');
    
    if (alertStat) {
        alertStat.textContent = currentAlerts;
        
        // Update localStorage data
        const dashboardData = JSON.parse(localStorage.getItem('dashboardData') || '{}');
        dashboardData.alerts = currentAlerts;
        localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
    }
}

// Initialize view all links
function initViewAllLinks() {
    document.querySelectorAll('.view-all-link').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const sectionTitle = this.closest('.section-header').querySelector('h3').textContent;
            showNotification(`Showing all ${sectionTitle.toLowerCase()}`, 'info');
        });
    });
}

// Initialize search functionality
function initSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const searchButton = document.querySelector('.search-bar button');
    
    if (searchInput && searchButton) {
        // Search on button click
        searchButton.addEventListener('click', performSearch);
        
        // Search on Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Perform search
function performSearch() {
    const searchInput = document.querySelector('.search-bar input');
    const query = searchInput.value.trim();
    
    if (query) {
        showNotification(`Searching for: "${query}"`, 'info');
        
        // Simulate search results
        setTimeout(() => {
            showNotification(`Found 15 results for "${query}"`, 'success');
        }, 1000);
    } else {
        showNotification('Please enter a search term', 'warning');
    }
}


// Real-time updates
function startRealTimeUpdates() {
    // Update metrics every 30 seconds
    setInterval(() => {
        updateRealTimeData();
    }, 30000);
    
    // Update activities every minute
    setInterval(() => {
        addNewActivity();
    }, 60000);
}

// Update real-time data
function updateRealTimeData() {
    const dashboardData = JSON.parse(localStorage.getItem('dashboardData') || '{}');
    
    // Simulate small changes
    const updates = {
        totalUsers: Math.max(0, (dashboardData.totalUsers || 1248) + Math.floor(Math.random() * 5) - 1),
        activeDevices: Math.max(0, (dashboardData.activeDevices || 879) + Math.floor(Math.random() * 3) - 1),
        activeSessions: Math.max(0, (dashboardData.activeSessions || 342) + Math.floor(Math.random() * 10) - 5),
        systemHealth: Math.min(100, Math.max(80, (dashboardData.systemHealth || 98.7) + (Math.random() * 2 - 1)))
    };
    
    // Update data
    Object.assign(dashboardData, updates);
    localStorage.setItem('dashboardData', JSON.stringify(dashboardData));
    
    // Update UI
    updateDashboardMetrics(dashboardData);
    updateSystemHealth(dashboardData.systemHealth);
}

// Add new activity
function addNewActivity() {
    const users = ['Alex Johnson', 'Maria Garcia', 'David Kim', 'Sarah Williams', 'Mike Brown'];
    const actions = [
        'logged into the system',
        'updated their profile picture',
        'changed notification settings',
        'accessed the reports section',
        'downloaded user manual'
    ];
    
    const randomUser = users[Math.floor(Math.random() * users.length)];
    const randomAction = actions[Math.floor(Math.random() * actions.length)];
    
    const newActivity = {
        name: randomUser,
        time: 'Just now',
        action: randomAction,
        avatar: 'images/admin.png' // Default avatar
    };
    
    // Add to activity list
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        const newItem = document.createElement('li');
        newItem.className = 'activity-item';
        newItem.style.animation = 'slideIn 0.3s ease';
        newItem.innerHTML = `
            <div class="activity-profile">
                <img src="${newActivity.avatar}" alt="${newActivity.name}" class="user-avatar">
            </div>
            <div class="activity-content">
                <div class="activity-header">
                    <div class="activity-user">${newActivity.name}</div>
                    <div class="activity-time">${newActivity.time}</div>
                </div>
                <div class="activity-desc">${newActivity.action}</div>
            </div>
        `;
        
        activityList.insertBefore(newItem, activityList.firstChild);
        
        // Keep only last 10 activities
        if (activityList.children.length > 10) {
            activityList.removeChild(activityList.lastChild);
        }
    }
}

// Refresh dashboard
function refreshDashboard() {
    showNotification('Refreshing dashboard...', 'info');
    
    // Reload all data
    loadDashboardData();
    
    setTimeout(() => {
        showNotification('Dashboard updated successfully!', 'success');
    }, 1000);
}

// Add CSS animations
function addDashboardAnimations() {
    if (!document.querySelector('#dashboard-animations')) {
        const style = document.createElement('style');
        style.id = 'dashboard-animations';
        style.textContent = `
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
            @keyframes slideIn {
                from { 
                    opacity: 0;
                    transform: translateX(-20px);
                }
                to { 
                    opacity: 1;
                    transform: translateX(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// Export dashboard functions
window.DashboardManager = {
    initDashboard,
    refreshDashboard,
    updateDashboardMetrics,
    updateRecentActivities
};

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Add animations
    addDashboardAnimations();
    
    // Check if user is logged in and on dashboard
    const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
    const dashboardVisible = document.getElementById('dashboard')?.style.display !== 'none';
    
    if (isAuthenticated && dashboardVisible) {
        setTimeout(() => {
            initDashboard();
        }, 500);
    }
});







//User Management functionality//
function initUserManagement() {
  // Add your existing user management functionality here
  const addUserBtn = document.getElementById('addUserBtn');
  const addUserModal = document.getElementById('addUserModal');
  const cancelAddUser = document.getElementById('cancelAddUser');
  
  if (addUserBtn && addUserModal) {
    addUserBtn.addEventListener('click', function() {
      addUserModal.style.display = 'block';
    });
  }
  
  if (cancelAddUser && addUserModal) {
    cancelAddUser.addEventListener('click', function() {
      addUserModal.style.display = 'none';
    });
  }
}





// Activity Monitoring functionality//
function initActivityMonitoring() {
  const activityData = {
    loginHistory: [
      {
        name: "Sarah Johnson",
        email: "admin@example.com",
        avatar: "images/user1.jpg",
        loginTime: "Today, 10:02 AM",
        location: "Cebu, CDO",
        device: "Chrome / Windows",
        status: "active"
      },
      {
        name: "Michael Chen",
        email: "michaelchen@gmail.com",
        avatar: "images/user2.png",
        loginTime: "Today, 09:47 AM",
        location: "Iligan, CDO",
        device: "Safari / MacOS",
        status: "active"
      },
      {
        name: "Emma Rodriguez",
        email: "emmarodriguez@example.com",
        avatar: "images/user3.png",
        loginTime: "Today, 08:51 AM",
        location: "Bukidnon, CDO",
        device: "Firefox / Linux",
        status: "active"
      },
      {
        name: "David Kim",
        email: "david.kim@example.com",
        avatar: "images/user1.jpg",
        loginTime: "Wednesday, 17:32 PM",
        location: "Ozamiz, CDO",
        device: "Edge / Windows",
        status: "others"
      },
      {
        name: "Olivia Smith",
        email: "olivia.smith@example.com",
        avatar: "images/user2.png",
        loginTime: "Wednesday, 14:45 PM",
        location: "Camiguin, CDO",
        device: "Chrome / Android",
        status: "others"
      }
    ],
    activeUsers: [
      { name: "Sarah Johnson", role: "Manager", avatar: "images/user1.jpg" },
      { name: "Michael Chen", role: "Product Designer", avatar: "images/user2.png" },
      { name: "Emma Rodriguez", role: "Developer", avatar: "images/user3.png" }
    ],
    systemLogs: [
      { type: "warning", title: "Network Based Attempt", description: "Attempt to login from new network detected" },
      { type: "success", title: "Active Session", description: "New user session established successfully" },
      { type: "info", title: "New User Registration", description: "New user account created in system" },
      { type: "error", title: "Bug Detected", description: "Minor system bug detected in login module" },
      { type: "settings", title: "Job Settings", description: "Scheduled job settings updated" }
    ],
    currentSessions: [
      { name: "Sarah Johnson", activity: "Working Dashboard", avatar: "images/user1.jpg" },
      { name: "Michael Chen", activity: "Testing Session", avatar: "images/user2.png" },
      { name: "Emma Rodriguez", activity: "API Documentation", avatar: "images/user3.png" },
      { name: "James Wilson", activity: "Reports Overview", avatar: "images/user1.jpg" }
    ]
  };

  // Render login history
  const loginHistoryBody = document.getElementById('loginHistoryBody');
  if (loginHistoryBody) {
    loginHistoryBody.innerHTML = activityData.loginHistory.map(login => `
      <tr>
        <td>
          <div class="user-info">
            <div class="user-avatar-small">
              <img src="${login.avatar}" alt="${login.name}">
            </div>
            <div class="user-details">
              <div class="user-name">${login.name}</div>
              <div class="user-email">${login.email}</div>
            </div>
          </div>
        </td>
        <td>
          <div class="login-time">
            <div class="date">${login.loginTime}</div>
          </div>
        </td>
        <td>${login.location}</td>
        <td>${login.device}</td>
        <td><span class="badge status-${login.status}">${login.status.charAt(0).toUpperCase() + login.status.slice(1)}</span></td>
      </tr>
    `).join('');
  }

  // Render active users
  const activeUsersList = document.getElementById('activeUsersList');
  if (activeUsersList) {
    activeUsersList.innerHTML = activityData.activeUsers.map(user => `
      <div class="active-user">
        <div class="user-info-small">
          <div class="user-avatar-tiny">
            <img src="${user.avatar}" alt="${user.name}">
          </div>
          <div class="user-details">
            <div class="user-name">${user.name}</div>
            <div class="user-role">${user.role}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Render system logs
  const systemLogsList = document.getElementById('systemLogsList');
  if (systemLogsList) {
    const getLogIcon = (type) => {
      const icons = { warning: 'exclamation-triangle', success: 'check-circle', info: 'info-circle', error: 'bug', settings: 'cog' };
      return icons[type] || 'info-circle';
    };
    
    systemLogsList.innerHTML = activityData.systemLogs.map(log => `
      <div class="log-item">
        <div class="log-icon ${log.type}">
          <i class="fas fa-${getLogIcon(log.type)}"></i>
        </div>
        <div class="log-content">
          <div class="log-title">${log.title}</div>
          <div class="log-desc">${log.description}</div>
        </div>
      </div>
    `).join('');
  }

  // Render sessions
  const sessionsList = document.getElementById('sessionsList');
  if (sessionsList) {
    sessionsList.innerHTML = activityData.currentSessions.map(session => `
      <div class="session-item">
        <div class="user-info-small">
          <div class="user-avatar-tiny">
            <img src="${session.avatar}" alt="${session.name}">
          </div>
          <div class="user-details">
            <div class="user-name">${session.name}</div>
            <div class="session-activity">${session.activity}</div>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Add event listeners for Activity Monitoring
  setupActivityMonitoringEvents();
}
function setupActivityMonitoringEvents() {
  // Time filter buttons
  const timeFilters = document.querySelectorAll('#activityMonitoringView .time-filter');
  timeFilters.forEach(filter => {
    filter.addEventListener('click', function() {
      timeFilters.forEach(f => f.classList.remove('active'));
      this.classList.add('active');
      alert(`Showing data for: ${this.textContent}`);
    });
  });

  // Pagination buttons
  const prevPage = document.getElementById('prevPage');
  const nextPage = document.getElementById('nextPage');
  
  if (prevPage) prevPage.addEventListener('click', () => alert('Loading previous page...'));
  if (nextPage) nextPage.addEventListener('click', () => alert('Loading next page...'));

  // View all sessions
  const viewAllSessions = document.getElementById('viewAllSessions');
  if (viewAllSessions) {
    viewAllSessions.addEventListener('click', function(e) {
      e.preventDefault();
      alert('Showing all active sessions');
    });
  }
}






// Device Monitoring functionality //
document.addEventListener('DOMContentLoaded', function() {
    // View Toggle Functionality
    const viewButtons = document.querySelectorAll('.view-btn');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            viewButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // In a real application, you would switch between grid and table views
            if (this.textContent.includes('Grid')) {
                // Switch to grid view
                console.log('Switching to grid view');
            } else {
                // Switch to table view
                console.log('Switching to table view');
            }
        });
    });
    
    // Search Functionality
    const searchBar = document.querySelector('.search-bar');
    searchBar.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        filterDevices(searchTerm);
    });
    
    // Filter Button
    const filterButton = document.querySelector('.filter-button');
    filterButton.addEventListener('click', function() {
        // In a real application, this would open a filter modal
        console.log('Opening filter options');
    });
    
    // Add Device Button
    const addDeviceButton = document.querySelector('.add-device-button');
    addDeviceButton.addEventListener('click', function() {
        // In a real application, this would open an add device form
        console.log('Opening add device form');
    });
    
    // Action Buttons
    const actionButtons = document.querySelectorAll('.action-button');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const deviceRow = this.closest('tr');
            const deviceName = deviceRow.cells[0].textContent;
            const action = this.textContent.toLowerCase();
            
            // Perform action based on button type
            switch(action) {
                case 'view':
                    viewDevice(deviceName);
                    break;
                case 'restart':
                    restartDevice(deviceName);
                    break;
                case 'notify':
                    notifyUser(deviceName);
                    break;
            }
        });
    });
    
    // Pagination
    const paginationButtons = document.querySelectorAll('.pagination-button');
    paginationButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (this.textContent === '...') return;
            
            paginationButtons.forEach(btn => btn.classList.remove('active'));
            
            if (this.textContent !== 'Previous' && this.textContent !== 'Next') {
                this.classList.add('active');
            }
            
            // In a real application, this would load the corresponding page
            console.log('Loading page:', this.textContent);
        });
    });
});

// Filter Devices based on search term
function filterDevices(searchTerm) {
    const rows = document.querySelectorAll('.device-table tbody tr');
    let visibleCount = 0;
    
    rows.forEach(row => {
        const deviceName = row.cells[0].textContent.toLowerCase();
        const userName = row.cells[1].textContent.toLowerCase();
        
        if (deviceName.includes(searchTerm) || userName.includes(searchTerm)) {
            row.style.display = '';
            visibleCount++;
        } else {
            row.style.display = 'none';
        }
    });
    
    // Update pagination info
    document.querySelector('.pagination-info').textContent = 
        `Showing 1 to ${visibleCount} of ${visibleCount} results`;
}

// Device Actions
function viewDevice(deviceName) {
    console.log(`Viewing details for ${deviceName}`);
    // In a real application, this would open a device details modal
    alert(`Viewing details for ${deviceName}`);
}

function restartDevice(deviceName) {
    console.log(`Restarting ${deviceName}`);
    // In a real application, this would send a restart command to the device
    if (confirm(`Are you sure you want to restart ${deviceName}?`)) {
        alert(`Restart command sent to ${deviceName}`);
    }
}

function notifyUser(deviceName) {
    console.log(`Notifying user about ${deviceName}`);
    // In a real application, this would send a notification to the assigned user
    alert(`Notification sent for ${deviceName}`);
}


// Force scroll to top when entering device monitoring view
function showDeviceMonitoring() {
  document.getElementById('deviceMonitoringView').style.display = 'block';
  // Scroll to top of the container
  document.getElementById('deviceMonitoringView').scrollTop = 0;
}

// If using navigation between views, add this to your navigation function
function navigateToSection(sectionId) {
  // Hide all sections
  document.querySelectorAll('.content-section').forEach(section => {
    section.style.display = 'none';
  });
  
  // Show selected section
  document.getElementById(sectionId).style.display = 'block';
  
  // Scroll to top of the section
  document.getElementById(sectionId).scrollTop = 0;
  
  // Optional: Scroll entire page to top
  window.scrollTo(0, 0);
}


// Add to your showSection function
function showSection(sectionId) {
    // Hide all sections
    const sections = ['dashboardOverview', 'userManagementView', 'activityMonitoringView', 
                     'alertsNotificationsView', 'feedbackSupportView', 'settingsView'];
    sections.forEach(id => {
        const element = document.getElementById(id);
        if (element) element.style.display = 'none';
    });
    
    // Show the selected section
    const activeSection = document.getElementById(sectionId);
    if (activeSection) {
        activeSection.style.display = 'block';
        
        // Initialize specific section functionality
        switch(sectionId) {
            case 'feedbackSupportView':
                initFeedbackSupport();
                break;
            // Other cases...
        }
    }
}






// Alerts & Notifications functionality //
// Alerts and Notifications Functionality
document.addEventListener('DOMContentLoaded', function() {
    initializeAlertsNotifications();
});

function initializeAlertsNotifications() {
    // Character counter
    const messageTextarea = document.getElementById('notificationMessage');
    const charCounter = document.querySelector('.char-counter');
    
    if (messageTextarea && charCounter) {
        messageTextarea.addEventListener('input', function() {
            const count = this.value.length;
            charCounter.textContent = `${count}/500 characters`;
            
            if (count > 500) {
                charCounter.style.color = '#dc3545';
            } else {
                charCounter.style.color = '#6c757d';
            }
        });
    }
    
    // Send notification form
    const sendForm = document.getElementById('sendNotificationForm');
    if (sendForm) {
        sendForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleSendNotification(this);
        });
    }
    
    // Cancel button
    const cancelBtn = document.querySelector('.btn-cancel');
    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            sendForm.reset();
            charCounter.textContent = '0/500 characters';
            showNotification('Form cleared', 'info');
        });
    }
    
    // Resolve buttons
    const resolveBtns = document.querySelectorAll('.btn-action.resolve');
    resolveBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const alertId = this.closest('tr').querySelector('td:first-child').textContent;
            handleResolveAlert(alertId, this);
        });
    });
    
    // Investigate buttons
    const investigateBtns = document.querySelectorAll('.btn-action.investigate');
    investigateBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const alertId = this.closest('tr').querySelector('td:first-child').textContent;
            handleInvestigateAlert(alertId);
        });
    });
    
    // Refresh button
    const refreshBtn = document.querySelector('.btn-refresh');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            handleRefreshAlerts(this);
        });
    }
    
    // View all button
    const viewAllBtn = document.querySelector('.btn-view-all');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', function() {
            window.location.href = '/notifications/all';
        });
    }
}

function handleSendNotification(form) {
    const formData = new FormData(form);
    const title = document.getElementById('notificationTitle').value;
    const message = document.getElementById('notificationMessage').value;
    
    if (!title.trim() || !message.trim()) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }
    
    if (message.length > 500) {
        showNotification('Message exceeds 500 character limit', 'error');
        return;
    }
    
    const sendBtn = form.querySelector('.btn-send');
    const originalText = sendBtn.textContent;
    
    sendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    sendBtn.disabled = true;
    
    // Simulate API call
    setTimeout(() => {
        sendBtn.textContent = originalText;
        sendBtn.disabled = false;
        
        showNotification('Notification sent successfully!', 'success');
        form.reset();
        document.querySelector('.char-counter').textContent = '0/500 characters';
    }, 2000);
}

function handleResolveAlert(alertId, button) {
    if (confirm(`Are you sure you want to resolve alert ${alertId}?`)) {
        button.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        button.disabled = true;
        
        setTimeout(() => {
            const row = button.closest('tr');
            row.style.opacity = '0.6';
            button.textContent = 'Resolved';
            button.style.background = '#6c757d';
            button.disabled = true;
            
            showNotification(`Alert ${alertId} resolved successfully`, 'success');
        }, 1500);
    }
}

function handleInvestigateAlert(alertId) {
    showNotification(`Opening investigation for alert ${alertId}...`, 'info');
    // Implement investigation functionality
}

function handleRefreshAlerts(button) {
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-sync-alt"></i> Refresh';
        button.disabled = false;
        showNotification('Alerts refreshed', 'success');
    }, 1000);
}

function showNotification(message, type) {
    // Create and show notification (you can use a library or custom implementation)
    alert(`${type.toUpperCase()}: ${message}`);
}


// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Add click event listeners to each navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
            
            // Hide all page views
            const pageViews = document.querySelectorAll('.page-view');
            pageViews.forEach(view => {
                view.style.display = 'none';
            });
            
            // Show the target page view
            const targetId = this.getAttribute('data-target');
            if (targetId) {
                const targetView = document.getElementById(targetId);
                if (targetView) {
                    targetView.style.display = 'block';
                }
            }
        });
    });
    
    // Show alerts & notifications by default (or whichever should be default)
    document.getElementById('alertsNotifications').style.display = 'block';
});







// Feedback & Support functionality //
// Feedback & Support functionality
function initFeedbackSupport() {
    console.log('Initializing Feedback & Support page');
    
    // Initialize reply functionality
    const replyButtons = document.querySelectorAll('.btn-reply');
    replyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const textarea = this.parentElement.querySelector('textarea');
            const message = textarea.value.trim();
            
            if (message) {
                postReply(this, message);
                textarea.value = '';
            } else {
                alert('Please enter a reply message');
            }
        });
    });
    
    // Initialize action buttons
    const actionButtons = document.querySelectorAll('.btn-action');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent.trim();
            handleFeedbackAction(this, action);
        });
    });
    
    // Initialize search functionality
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', debounce(function(e) {
            searchFeedback(e.target.value);
        }, 300));
    }
    
    // Initialize filter functionality
    const filterDropdowns = document.querySelectorAll('.filter-dropdown');
    filterDropdowns.forEach(dropdown => {
        dropdown.addEventListener('change', function() {
            applyFilters();
        });
    });
    
    // Initialize pagination
    const paginationButtons = document.querySelectorAll('.pagination-btn');
    paginationButtons.forEach(button => {
        button.addEventListener('click', function() {
            if (!this.classList.contains('active')) {
                handlePagination(this);
            }
        });
    });
}

// Post a reply
function postReply(button, message) {
    const feedbackItem = button.closest('.feedback-item');
    const conversation = feedbackItem.querySelector('.feedback-conversation');
    
    // Create new reply element
    const replyElement = document.createElement('div');
    replyElement.className = 'response-item admin-response';
    replyElement.innerHTML = `
        <div class="response-avatar">SA</div>
        <div class="response-content">
            <div class="response-header">
                <span class="response-author">System Admin (You)</span>
                <span class="response-time">Just now</span>
            </div>
            <div class="response-message">${message}</div>
        </div>
    `;
    
    conversation.appendChild(replyElement);
    
    // Show success message
    showNotification('Reply posted successfully', 'success');
}

// Handle feedback actions
function handleFeedbackAction(button, action) {
    const feedbackItem = button.closest('.feedback-item');
    const statusBadge = feedbackItem.querySelector('.status-badge');
    
    switch(action) {
        case 'Resolve':
            statusBadge.textContent = 'Resolved';
            statusBadge.className = 'status-badge status-resolved';
            showNotification('Feedback marked as resolved', 'success');
            break;
        case 'Edit':
            // Implement edit functionality
            showNotification('Edit functionality coming soon', 'info');
            break;
        case 'Archive':
            feedbackItem.style.opacity = '0.7';
            showNotification('Feedback archived', 'info');
            break;
    }
}

// Search feedback
function searchFeedback(query) {
    const feedbackItems = document.querySelectorAll('.feedback-item');
    let visibleCount = 0;
    
    feedbackItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(query.toLowerCase())) {
            item.style.display = 'block';
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });
    
    // Update pagination info
    const paginationInfo = document.querySelector('.pagination-info');
    if (paginationInfo) {
        paginationInfo.textContent = `Showing: ${visibleCount} of ${feedbackItems.length} Feedback Items`;
    }
}

// Apply filters
function applyFilters() {
    // Implement filter logic based on selected options
    console.log('Applying filters...');
}

// Handle pagination
function handlePagination(button) {
    const buttons = button.parentElement.querySelectorAll('.pagination-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    
    // Implement pagination logic
    console.log('Loading page:', button.textContent);
}

// Utility function for debouncing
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

// Show notification
function showNotification(message, type = 'info') {
    // You can implement a toast notification system here
    console.log(`${type.toUpperCase()}: ${message}`);
}

// Initialize when the page is shown
function showFeedbackSupport() {
    initFeedbackSupport();
}

// Add to your existing navigation setup
document.addEventListener('DOMContentLoaded', function() {
    // Your existing navigation code...
    
    // Add Feedback & Support to your navigation
    const feedbackLink = document.querySelector('a[data-target="feedbackSupportView"]');
    if (feedbackLink) {
        feedbackLink.addEventListener('click', function() {
            showFeedbackSupport();
        });
    }
});





// Settings functionality //
// Settings functionality - ONLY INITIALIZE WHEN USER IS LOGGED IN
function initSettings() {
    // Check if we're on the settings page and user is logged in
    const settingsView = document.getElementById('settingsView');
    if (!settingsView || settingsView.style.display === 'none') {
        return; // Don't initialize if not on settings page
    }
    
    console.log('Initializing Settings page');
    
    // Save Settings Functionality
    const saveButton = document.querySelector('.btn-primary');
    if (saveButton) {
        saveButton.addEventListener('click', function() {
            if (saveSettings()) {
                showNotification('Settings saved successfully!', 'success');
            }
        });
    }
    
    // Reset to Default Functionality
    const resetButton = document.querySelector('.btn-secondary');
    if (resetButton) {
        resetButton.addEventListener('click', function() {
            if (confirm('Are you sure you want to reset all settings to default?')) {
                resetSettings();
                showNotification('Settings reset to default!', 'info');
            }
        });
    }
    
    // Permission checkboxes functionality
    const permissionCheckboxes = document.querySelectorAll('.permissions-table input[type="checkbox"]');
    permissionCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function() {
            updatePermissionMatrix(this);
        });
    });
    
    // Color picker functionality
    const colorPicker = document.querySelector('.setting-color');
    if (colorPicker) {
        colorPicker.addEventListener('change', function() {
            updatePrimaryColor(this.value);
        });
    }
    
    // Load saved settings
    loadSettings();
}

// Save settings to localStorage
function saveSettings() {
    // Check if user is logged in before saving settings
    if (!isUserLoggedIn()) {
        console.log('User not logged in, cannot save settings');
        return false;
    }
    
    try {
        const settings = {
            darkMode: document.getElementById('darkModeToggle')?.checked || false,
            applicationName: document.querySelector('input[value="HydroVerde Admin"]')?.value || 'HydroVerde Admin',
            language: document.querySelector('.setting-select')?.value || 'English (US)',
            sessionTimeout: document.querySelector('input[type="number"]')?.value || 30,
            primaryColor: document.querySelector('.setting-color')?.value || '#3182ce',
            fontSize: document.querySelectorAll('.setting-select')[1]?.value || 'Medium',
            showHelpTips: document.querySelectorAll('.checkbox-container input[type="checkbox"]')[2]?.checked || true
        };
        
        localStorage.setItem('appSettings', JSON.stringify(settings));
        console.log('Settings saved:', settings);
        return true;
    } catch (error) {
        console.error('Error saving settings:', error);
        return false;
    }
}

// Load settings from localStorage
function loadSettings() {
    // Only load settings if user is logged in and on settings page
    if (!isUserLoggedIn()) {
        return;
    }
    
    const savedSettings = localStorage.getItem('appSettings');
    if (savedSettings) {
        try {
            const settings = JSON.parse(savedSettings);
            
            // Apply saved settings
            if (document.getElementById('darkModeToggle')) {
                document.getElementById('darkModeToggle').checked = settings.darkMode;
                document.body.classList.toggle('dark-mode', settings.darkMode);
            }
            
            const appNameInput = document.querySelector('input[value="HydroVerde Admin"]');
            if (appNameInput) appNameInput.value = settings.applicationName;
            
            console.log('Settings loaded:', settings);
        } catch (error) {
            console.error('Error loading settings:', error);
        }
    }
}

// Enhanced showNotification function with page check
function showNotification(message, type = 'info') {
    // Only show notifications when user is logged in and on dashboard
    if (!isUserLoggedIn()) {
        console.log('Notification suppressed - user not logged in:', message);
        return;
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        border-radius: 6px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}






