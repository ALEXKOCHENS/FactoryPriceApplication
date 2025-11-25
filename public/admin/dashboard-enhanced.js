class EnhancedDashboard {
    constructor() {
        this.refreshInterval = null;
        this.cache = new Map();
        this.lastUpdated = null;
        this.init();
    }

    init() {
        this.loadDashboardStats();
        this.loadRecentActivity();
        this.loadTopProducts();
        this.startAutoRefresh();
        this.setupResetHandlers();
        this.setupViewAllHandlers();
    }

    async loadDashboardStats(period = 'today') {
        try {
            const cacheKey = `stats_${period}`;
            const cached = this.cache.get(cacheKey);
            
            if (cached && Date.now() - cached.timestamp < 30000) {
                this.updateStatsDisplay(cached.data);
                return;
            }

            const response = await fetch(`/api/v1/admin/dashboard/stats?period=${period}`, {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
            });

            if (!response.ok) throw new Error('Failed to fetch dashboard stats');

            const result = await response.json();
            if (result.success) {
                this.cache.set(cacheKey, { data: result.data, timestamp: Date.now() });
                this.lastUpdated = result.lastUpdated;
                this.updateStatsDisplay(result.data);
                this.updateLastUpdatedTime();
            }
        } catch (error) {
            console.error('Error loading dashboard stats:', error);
            this.showFallbackStats();
        }
    }

    updateStatsDisplay(metrics) {
        const cards = [
            { selector: '.stat-card:nth-child(1)', metric: metrics.totalRevenue },
            { selector: '.stat-card:nth-child(2)', metric: metrics.totalOrders },
            { selector: '.stat-card:nth-child(3)', metric: metrics.newCustomers },
            { selector: '.stat-card:nth-child(4)', metric: metrics.productsSold }
        ];

        cards.forEach(({ selector, metric }) => {
            const card = document.querySelector(selector);
            if (card) this.updateCard(card, metric);
        });

        this.addTotalSellersCard(metrics.totalSellers);
    }

    updateCard(card, metric) {
        const valueEl = card.querySelector('.stat-value');
        const changeEl = card.querySelector('.stat-change');
        
        if (valueEl) {
            valueEl.textContent = metric.displayValue;
            valueEl.title = metric.tooltip;
        }
        
        if (changeEl) {
            const icon = this.getChangeIcon(metric.changeDirection);
            changeEl.innerHTML = `<i class="fas ${icon}"></i> ${metric.changeLabel}`;
            changeEl.className = `stat-change ${metric.changeDirection}`;
        }
    }

    getChangeIcon(direction) {
        switch (direction) {
            case 'up': return 'fa-arrow-up';
            case 'down': return 'fa-arrow-down';
            case 'neutral': return 'fa-minus';
            default: return 'fa-circle';
        }
    }

    addTotalSellersCard(sellersMetric) {
        const statsGrid = document.querySelector('.stats-grid');
        if (!statsGrid || statsGrid.children.length >= 5) return;

        const sellersCard = document.createElement('div');
        sellersCard.className = 'stat-card';
        sellersCard.innerHTML = `
            <div class="stat-header">
                <div class="stat-title">Total Sellers</div>
                <div class="stat-icon sellers">
                    <i class="fas fa-store"></i>
                </div>
            </div>
            <div class="stat-value" title="${sellersMetric.tooltip}">${sellersMetric.displayValue}</div>
            <div class="stat-change ${sellersMetric.changeDirection}">
                <i class="fas ${this.getChangeIcon(sellersMetric.changeDirection)}"></i> ${sellersMetric.changeLabel}
            </div>
            <button class="reset-btn" data-metric="totalSellers" title="Reset to zero">
                <i class="fas fa-undo"></i>
            </button>
        `;
        
        statsGrid.appendChild(sellersCard);
        this.addResetButton(sellersCard);
    }

    addResetButton(card) {
        const existingBtn = card.querySelector('.reset-btn');
        if (existingBtn) return;

        const resetBtn = document.createElement('button');
        resetBtn.className = 'reset-btn';
        resetBtn.innerHTML = '<i class="fas fa-undo"></i>';
        resetBtn.title = 'Reset to zero';
        resetBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: var(--danger-color);
            color: white;
            border: none;
            border-radius: 50%;
            width: 24px;
            height: 24px;
            font-size: 10px;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.3s;
        `;
        
        card.style.position = 'relative';
        card.appendChild(resetBtn);
        
        card.addEventListener('mouseenter', () => resetBtn.style.opacity = '1');
        card.addEventListener('mouseleave', () => resetBtn.style.opacity = '0');
    }

    setupResetHandlers() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('.reset-btn')) {
                const btn = e.target.closest('.reset-btn');
                const metric = btn.dataset.metric || this.getMetricFromCard(btn);
                this.showResetModal(metric);
            }
        });
    }

    getMetricFromCard(btn) {
        const card = btn.closest('.stat-card');
        const title = card.querySelector('.stat-title').textContent.toLowerCase();
        
        const metricMap = {
            'total revenue': 'totalRevenue',
            'total orders': 'totalOrders',
            'new customers': 'newCustomers',
            'products sold': 'productsSold',
            'total sellers': 'totalSellers'
        };
        
        return metricMap[title] || 'unknown';
    }

    showResetModal(metric) {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 500px;">
                <div class="modal-header">
                    <h3>Reset ${metric} to Zero</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="reset-form">
                    <p><strong>Warning:</strong> This will reset the display value to zero without deleting historical data.</p>
                    <div class="form-group">
                        <label>Reason for reset:</label>
                        <textarea id="reset-reason" placeholder="Enter reason for resetting this metric..." required></textarea>
                    </div>
                    <div class="form-group">
                        <label>Type "RESET" to confirm:</label>
                        <input type="text" id="reset-confirm" placeholder="RESET" required>
                    </div>
                    <div class="form-actions">
                        <button class="btn btn-danger" id="confirm-reset">Reset Metric</button>
                        <button class="btn btn-secondary" id="cancel-reset">Cancel</button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelector('.modal-close').onclick = () => modal.remove();
        modal.querySelector('#cancel-reset').onclick = () => modal.remove();
        modal.querySelector('#confirm-reset').onclick = () => this.confirmReset(metric, modal);
        
        // Real-time validation
        const confirmBtn = modal.querySelector('#confirm-reset');
        const reasonInput = modal.querySelector('#reset-reason');
        const confirmInput = modal.querySelector('#reset-confirm');
        
        const validateInputs = () => {
            const hasReason = reasonInput.value.trim().length > 0;
            const hasConfirm = confirmInput.value.trim() === 'RESET';
            confirmBtn.disabled = !(hasReason && hasConfirm);
            confirmBtn.style.opacity = confirmBtn.disabled ? '0.5' : '1';
        };
        
        reasonInput.addEventListener('input', validateInputs);
        confirmInput.addEventListener('input', validateInputs);
        validateInputs(); // Initial check
        
        modal.onclick = (e) => {
            if (e.target === modal) modal.remove();
        };
    }

    async confirmReset(metric, modal) {
        const reason = document.getElementById('reset-reason').value.trim();
        const confirm = document.getElementById('reset-confirm').value.trim();
        
        if (!reason) {
            alert('Please provide a reason for the reset');
            return;
        }
        
        if (confirm !== 'RESET') {
            alert('Please type "RESET" to confirm');
            return;
        }

        try {
            const response = await fetch('/api/v1/admin/dashboard/reset-metric', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('adminToken')}`
                },
                body: JSON.stringify({ metric, reason })
            });

            const result = await response.json();
            
            if (result.success) {
                modal.remove();
                this.cache.clear();
                this.loadDashboardStats();
                this.showSuccessMessage(`${metric} has been reset to zero`);
            } else {
                alert('Failed to reset metric: ' + result.error);
            }
        } catch (error) {
            console.error('Reset error:', error);
            alert('Failed to reset metric');
        }
    }

    showSuccessMessage(message) {
        const toast = document.createElement('div');
        toast.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: var(--success-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: 5px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;
        toast.textContent = message;
        
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    }

    async loadRecentActivity() {
        try {
            const response = await fetch('/api/v1/admin/dashboard/activity', {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
            });

            if (!response.ok) throw new Error('Failed to fetch recent activity');

            const data = await response.json();
            if (data.success) {
                this.updateActivityDisplay(data.data);
            } else {
                this.updateActivityDisplay([]);
            }
        } catch (error) {
            console.error('Error loading recent activity:', error);
            this.updateActivityDisplay([]);
        }
    }

    updateActivityDisplay(activities) {
        const activityList = document.querySelector('.activity-list');
        if (!activityList) return;

        activityList.innerHTML = '';

        if (!activities || activities.length === 0) {
            activityList.innerHTML = `
                <li class="activity-item">
                    <div class="activity-icon neutral">
                        <i class="fas fa-info-circle"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-text">0 Activity</div>
                        <div class="activity-time">No recent activity found</div>
                    </div>
                </li>
            `;
            return;
        }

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

    updateLastUpdatedTime() {
        let indicator = document.querySelector('.last-updated');
        if (!indicator) {
            indicator = document.createElement('div');
            indicator.className = 'last-updated';
            indicator.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: var(--card-bg);
                padding: 0.5rem 1rem;
                border-radius: 20px;
                font-size: 0.8rem;
                color: var(--text-secondary);
                border: 1px solid var(--text-secondary);
            `;
            document.body.appendChild(indicator);
        }
        
        if (this.lastUpdated) {
            const time = new Date(this.lastUpdated).toLocaleTimeString();
            indicator.textContent = `Last updated: ${time}`;
        }
    }

    showFallbackStats() {
        const fallbackData = {
            totalRevenue: { displayValue: 'UGX 0', changeLabel: 'No data', changeDirection: 'neutral', tooltip: 'No data available' },
            totalOrders: { displayValue: '0', changeLabel: 'No data', changeDirection: 'neutral', tooltip: 'No data available' },
            newCustomers: { displayValue: '0', changeLabel: 'No data', changeDirection: 'neutral', tooltip: 'No data available' },
            productsSold: { displayValue: '0', changeLabel: 'No data', changeDirection: 'neutral', tooltip: 'No data available' },
            totalSellers: { displayValue: '0', changeLabel: 'No data', changeDirection: 'neutral', tooltip: 'No data available' }
        };
        this.updateStatsDisplay(fallbackData);
    }

    async updateSalesChart(period = 'days') {
        try {
            const response = await fetch(`/api/v1/admin/dashboard/sales-chart?period=${period}`, {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
            });

            if (!response.ok) throw new Error('Failed to fetch sales chart data');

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

    async loadTopProducts() {
        try {
            const response = await fetch('/api/v1/admin/dashboard/top-products', {
                headers: { 'Authorization': `Bearer ${localStorage.getItem('adminToken')}` }
            });

            if (!response.ok) throw new Error('Failed to fetch top products');

            const data = await response.json();
            if (data.success) {
                this.updateProductsDisplay(data.data);
            } else {
                this.updateProductsDisplay([]);
            }
        } catch (error) {
            console.error('Error loading top products:', error);
            this.updateProductsDisplay([]);
        }
    }

    updateProductsDisplay(products) {
        const tbody = document.querySelector('.products-table tbody');
        if (!tbody) return;

        tbody.innerHTML = '';

        if (!products || products.length === 0) {
            tbody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; padding: 20px; color: var(--text-secondary);">
                        0 Products found
                    </td>
                </tr>
            `;
            return;
        }

        products.forEach((product, index) => {
            const row = document.createElement('tr');
            const progressWidth = Math.min(100, (product.sold / Math.max(...products.map(p => p.sold))) * 100);
            const progressClass = progressWidth > 70 ? 'progress-high' : progressWidth > 40 ? 'progress-medium' : 'progress-low';
            
            row.innerHTML = `
                <td>
                    <div class="product-info">
                        <img src="${product.image}" alt="${product.name}" class="product-image" onerror="this.src='https://via.placeholder.com/40x40?text=No+Image'">
                        <div class="product-name">${product.name}</div>
                    </div>
                </td>
                <td>UGX ${product.price.toLocaleString('en-UG')}</td>
                <td>${product.sold}</td>
                <td>
                    <div class="progress-bar">
                        <div class="progress-fill ${progressClass}" style="width: ${progressWidth}%;"></div>
                    </div>
                </td>
            `;
            
            tbody.appendChild(row);
        });
    }

    setupViewAllHandlers() {
        document.addEventListener('click', (e) => {
            if (e.target.closest('a[href="#"]') && e.target.textContent.includes('View All')) {
                e.preventDefault();
                const section = e.target.closest('.activity-section, .products-section');
                if (section) {
                    this.showViewAllModal(section.classList.contains('activity-section') ? 'activity' : 'products');
                }
            }
        });
    }

    showViewAllModal(type) {
        const modal = document.createElement('div');
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width: 800px;">
                <div class="modal-header">
                    <h3>All ${type === 'activity' ? 'Recent Activity' : 'Top Selling Products'}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body" id="view-all-content">
                    <div style="text-align: center; padding: 40px; color: var(--text-secondary);">
                        ${type === 'activity' ? 'No activity found' : 'No products found'}
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        modal.querySelector('.modal-close').onclick = () => modal.remove();
        modal.onclick = (e) => {
            if (e.target === modal) modal.remove();
        };
    }

    startAutoRefresh() {
        this.refreshInterval = setInterval(() => {
            this.loadDashboardStats();
            this.loadRecentActivity();
            this.loadTopProducts();
        }, 30000);
    }

    stopAutoRefresh() {
        if (this.refreshInterval) {
            clearInterval(this.refreshInterval);
            this.refreshInterval = null;
        }
    }

    refresh() {
        this.cache.clear();
        this.loadDashboardStats();
        this.loadRecentActivity();
        this.loadTopProducts();
    }
}

document.addEventListener('DOMContentLoaded', function() {
    window.enhancedDashboard = new EnhancedDashboard();
    
    // Add reset buttons to existing cards
    document.querySelectorAll('.stat-card').forEach(card => {
        window.enhancedDashboard.addResetButton(card);
    });
    
    // Update chart period handlers
    const chartActions = document.querySelectorAll('.chart-action');
    chartActions.forEach(action => {
        action.addEventListener('click', () => {
            const period = action.getAttribute('data-period');
            if (window.enhancedDashboard) {
                window.enhancedDashboard.updateSalesChart(period);
            }
        });
    });
});