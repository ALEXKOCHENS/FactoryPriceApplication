// Dashboard Data Management
class DashboardData {
    constructor() {
        this.refreshInterval = null;
        this.init();
    }

    init() {
        this.loadDashboardStats();
        this.loadRecentActivity();
        this.startAutoRefresh();
    }

    async loadDashboardStats() {
        try {
            const response = await fetch('/api/v1/admin/dashboard/stats', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch dashboard stats');
            }

            const data = await response.json();
            if (data.success) {
                this.updateStatsDisplay(data.data);
            }
        } catch (error) {
            console.error('Error loading dashboard stats:', error);
            this.showFallbackStats();
        }
    }

    updateStatsDisplay(stats) {
        // Update Total Revenue
        const revenueCard = document.querySelector('.stat-card:nth-child(1)');
        if (revenueCard) {
            const valueEl = revenueCard.querySelector('.stat-value');
            const changeEl = revenueCard.querySelector('.stat-change');
            
            valueEl.textContent = `UGX ${this.formatNumber(stats.totalRevenue.value)}`;
            changeEl.innerHTML = `<i class="fas fa-arrow-${stats.totalRevenue.trend === 'up' ? 'up' : 'down'}"></i> ${Math.abs(stats.totalRevenue.change)}% from last month`;
            changeEl.className = `stat-change ${stats.totalRevenue.trend === 'up' ? 'positive' : 'negative'}`;
        }

        // Update Total Orders
        const ordersCard = document.querySelector('.stat-card:nth-child(2)');
        if (ordersCard) {
            const valueEl = ordersCard.querySelector('.stat-value');
            const changeEl = ordersCard.querySelector('.stat-change');
            
            valueEl.textContent = this.formatCount(stats.totalOrders.value);
            changeEl.innerHTML = `<i class="fas fa-arrow-${stats.totalOrders.trend === 'up' ? 'up' : 'down'}"></i> ${Math.abs(stats.totalOrders.change)}% from last month`;
            changeEl.className = `stat-change ${stats.totalOrders.trend === 'up' ? 'positive' : 'negative'}`;
        }

        // Update New Customers
        const customersCard = document.querySelector('.stat-card:nth-child(3)');
        if (customersCard) {
            const valueEl = customersCard.querySelector('.stat-value');
            const changeEl = customersCard.querySelector('.stat-change');
            
            valueEl.textContent = this.formatCount(stats.newCustomers.value);
            changeEl.innerHTML = `<i class="fas fa-arrow-${stats.newCustomers.trend === 'up' ? 'up' : 'down'}"></i> ${Math.abs(stats.newCustomers.change)}% from last month`;
            changeEl.className = `stat-change ${stats.newCustomers.trend === 'up' ? 'positive' : 'negative'}`;
        }

        // Update Products Sold
        const productsCard = document.querySelector('.stat-card:nth-child(4)');
        if (productsCard) {
            const valueEl = productsCard.querySelector('.stat-value');
            const changeEl = productsCard.querySelector('.stat-change');
            
            valueEl.textContent = this.formatCount(stats.productsSold.value);
            changeEl.innerHTML = `<i class="fas fa-arrow-${stats.productsSold.trend === 'up' ? 'up' : 'down'}"></i> ${Math.abs(stats.productsSold.change)}% from last month`;
            changeEl.className = `stat-change ${stats.productsSold.trend === 'up' ? 'positive' : 'negative'}`;
        }

        // Add Total Sellers card if it doesn't exist
        this.addTotalSellersCard(stats.totalSellers);
    }

    addTotalSellersCard(sellersData) {
        const statsGrid = document.querySelector('.stats-grid');
        if (!statsGrid) return;

        // Check if Total Sellers card already exists
        if (statsGrid.children.length >= 5) return;

        const sellersCard = document.createElement('div');
        sellersCard.className = 'stat-card';
        sellersCard.innerHTML = `
            <div class="stat-header">
                <div class="stat-title">Total Sellers</div>
                <div class="stat-icon sellers">
                    <i class="fas fa-store"></i>
                </div>
            </div>
            <div class="stat-value">${this.formatCount(sellersData.value)}</div>
            <div class="stat-change neutral">
                <i class="fas fa-minus"></i> New metric
            </div>
        `;
        
        statsGrid.appendChild(sellersCard);
    }

    async loadRecentActivity() {
        try {
            const response = await fetch('/api/v1/admin/dashboard/activity', {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch recent activity');
            }

            const data = await response.json();
            if (data.success) {
                this.updateActivityDisplay(data.data);
            }
        } catch (error) {
            console.error('Error loading recent activity:', error);
        }
    }

    updateActivityDisplay(activities) {
        const activityList = document.querySelector('.activity-list');
        if (!activityList) return;

        activityList.innerHTML = '';

        activities.forEach(activity => {
            const activityItem = document.createElement('li');
            activityItem.className = 'activity-item';
            
            const iconClass = this.getActivityIconClass(activity.iconType);
            const timeAgo = this.getTimeAgo(new Date(activity.time));
            
            activityItem.innerHTML = `
                <div class="activity-icon ${activity.iconType}">
                    <i class="${iconClass}"></i>
                </div>
                <div class="activity-content">
                    <div class="activity-text">${activity.message}</div>
                    <div class="activity-time">${timeAgo}</div>
                </div>
            `;
            
            activityList.appendChild(activityItem);
        });
    }

    getActivityIconClass(iconType) {
        const iconMap = {
            'success': 'fas fa-shopping-cart',
            'info': 'fas fa-user-plus',
            'warning': 'fas fa-exclamation-triangle',
            'error': 'fas fa-times-circle'
        };
        return iconMap[iconType] || 'fas fa-info-circle';
    }

    getTimeAgo(date) {
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);
        
        if (diffInSeconds < 60) return 'Just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
        return `${Math.floor(diffInSeconds / 86400)} days ago`;
    }

    formatNumber(num) {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        } else if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toLocaleString();
    }

    formatCount(num) {
        if (num >= 1000) {
            return (num / 1000).toFixed(1) + 'K';
        }
        return num.toString();
    }

    showFallbackStats() {
        // Show zero values when data can't be loaded
        const statsData = {
            totalRevenue: { value: 0, change: 0, trend: 'neutral' },
            totalOrders: { value: 0, change: 0, trend: 'neutral' },
            newCustomers: { value: 0, change: 0, trend: 'neutral' },
            productsSold: { value: 0, change: 0, trend: 'neutral' },
            totalSellers: { value: 0, change: 0, trend: 'neutral' }
        };
        this.updateStatsDisplay(statsData);
    }

    async updateSalesChart(period = 'days') {
        try {
            const response = await fetch(`/api/v1/admin/dashboard/sales-chart?period=${period}`, {
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
                }
            });

            if (!response.ok) {
                throw new Error('Failed to fetch sales chart data');
            }

            const data = await response.json();
            if (data.success && window.salesChart) {
                window.salesChart.data.labels = data.data.labels;
                window.salesChart.data.datasets[0].data = data.data.data;
                window.salesChart.update();
            }
        } catch (error) {
            console.error('Error updating sales chart:', error);
        }
    }

    startAutoRefresh() {
        // Refresh dashboard data every 30 seconds
        this.refreshInterval = setInterval(() => {
            this.loadDashboardStats();
            this.loadRecentActivity();
        }, 30000);
    }

    stopAutoRefresh() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
            this.refreshInterval = null;
        }
    }

    refresh() {
        this.loadDashboardStats();
        this.loadRecentActivity();
    }
}

// Initialize dashboard data when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.dashboardData = new DashboardData();
    
    // Update chart period handlers to use dynamic data
    const chartActions = document.querySelectorAll('.chart-action');
    chartActions.forEach(action => {
        action.addEventListener('click', () => {
            const period = action.getAttribute('data-period');
            if (window.dashboardData) {
                window.dashboardData.updateSalesChart(period);
            }
        });
    });
});