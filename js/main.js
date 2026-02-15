// Main Application
import { DataLoader } from './dataLoader.js';
import { RoutineViewer } from './routineViewer.js';
import { GanttChart } from './ganttChart.js';
import { Calendar } from './calendar.js';
import { Analytics } from './analytics.js';
import { StudyLog } from './studyLog.js';

class App {
    constructor() {
        this.currentPage = 'dashboard';
        this.dataLoader = new DataLoader();
        this.routineViewer = null;
        this.ganttChart = null;
        this.calendar = null;
        this.analytics = null;
        this.studyLog = null;
        
        this.init();
    }

    async init() {
        try {
            // Show loading
            this.showLoading();

            // Load data
            await this.dataLoader.loadAllData();

            // Initialize modules
            this.routineViewer = new RoutineViewer(this.dataLoader);
            this.ganttChart = new GanttChart(this.dataLoader);
            this.calendar = new Calendar(this.dataLoader);
            this.analytics = new Analytics(this.dataLoader);
            this.studyLog = new StudyLog(this.dataLoader);

            // Setup navigation
            this.setupNavigation();

            // Setup theme toggle
            this.setupTheme();

            // Setup quick actions
            this.setupQuickActions();

            // Render initial page
            this.updateDashboard();
            this.showPage('dashboard');
        } catch (error) {
            console.error('Error initializing app:', error);
            // Show error message
            const main = document.querySelector('.main-content');
            if (main) {
                main.innerHTML = `
                    <div class="container">
                        <div class="empty-state">
                            <div class="empty-state-icon">⚠️</div>
                            <h3>Error Loading Application</h3>
                            <p style="color: var(--danger); font-weight: 600;">${error.message || 'Unknown error occurred'}</p>
                            <p style="margin-top: var(--spacing-lg); font-size: var(--font-size-sm);">
                                Please check:<br>
                                • Browser console (F12) for detailed errors<br>
                                • Make sure you're running a local web server<br>
                                • Data files exist in the data/ folder
                            </p>
                            <button onclick="location.reload()" class="btn-primary" style="margin-top: var(--spacing-lg);">
                                Reload Page
                            </button>
                        </div>
                    </div>
                `;
            }
        } finally {
            // Always hide loading, even if there's an error
            this.hideLoading();
        }
    }

    setupNavigation() {
        const navButtons = document.querySelectorAll('.nav-btn');
        navButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const page = btn.dataset.page;
                this.showPage(page);
            });
        });
    }

    showPage(pageName) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.page === pageName);
        });

        // Update pages
        document.querySelectorAll('.page').forEach(page => {
            page.classList.toggle('active', page.id === pageName);
        });

        this.currentPage = pageName;

        // Render page-specific content
        switch (pageName) {
            case 'routine':
                this.routineViewer.render();
                break;
            case 'gantt':
                this.ganttChart.render();
                break;
            case 'calendar':
                this.calendar.render();
                break;
            case 'analytics':
                this.analytics.render();
                break;
            case 'topics':
                this.renderTopics();
                break;
            case 'studylog':
                this.studyLog.render();
                break;
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    setupTheme() {
        const theme = this.dataLoader.loadTheme();
        document.documentElement.setAttribute('data-theme', theme);
        this.updateThemeIcon(theme);

        const themeToggle = document.getElementById('themeToggle');
        themeToggle?.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            
            document.documentElement.setAttribute('data-theme', newTheme);
            this.dataLoader.saveTheme(newTheme);
            this.updateThemeIcon(newTheme);
        });
    }

    updateThemeIcon(theme) {
        const icon = document.querySelector('.theme-icon');
        if (icon) {
            icon.textContent = theme === 'dark' ? '☀️' : '🌙';
        }
    }

    setupQuickActions() {
        const actionCards = document.querySelectorAll('.action-card');
        actionCards.forEach(card => {
            card.addEventListener('click', () => {
                const page = card.dataset.goto;
                if (page) this.showPage(page);
            });
        });
    }

    updateDashboard() {
        const stats = this.dataLoader.getCompletionStats();
        const currentDay = this.dataLoader.getCurrentDay();
        const totalDays = this.dataLoader.ganttData?.timeline.totalDays || 75;
        const weeklyHours = this.dataLoader.calculateWeeklyStudyHours();

        // Update progress bar
        const progressPercent = Math.round((currentDay / totalDays) * 100);
        const progressFill = document.getElementById('overallProgress');
        const progressText = document.getElementById('progressText');
        
        if (progressFill) {
            progressFill.style.width = `${progressPercent}%`;
        }
        if (progressText) {
            progressText.textContent = `Day ${currentDay} of ${totalDays} - ${progressPercent}% Complete`;
        }

        // Update stats
        if (stats) {
            this.updateStat('totalTopics', stats.total);
            this.updateStat('completedTopics', stats.completed);
        }
        
        const weeksCompleted = Math.floor((currentDay - 1) / 7);
        this.updateStat('weeksCompleted', weeksCompleted);
        this.updateStat('studyHours', weeklyHours.toFixed(1));

        // Update current focus
        this.updateCurrentModules();
    }

    updateStat(id, value) {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = value;
        }
    }

    updateCurrentModules() {
        const container = document.getElementById('currentModules');
        if (!container) return;

        const modules = this.dataLoader.getCurrentModules();
        
        if (modules.length === 0) {
            container.innerHTML = '<p>No active modules for today.</p>';
            return;
        }

        const html = modules.map(module => {
            const isCompleted = this.dataLoader.isModuleCompleted(module.name, module.topic);
            const statusClass = isCompleted ? 'completed' : 'in-progress';
            const statusText = isCompleted ? 'Completed' : 'In Progress';
            
            return `
                <div class="topic-card">
                    <div class="topic-header">
                        <div class="topic-title">${module.name}</div>
                        <span class="topic-status ${statusClass}">${statusText}</span>
                    </div>
                    <div class="topic-dates">${module.startDate} - ${module.endDate}</div>
                    <div class="topic-duration">${module.duration}</div>
                    <span class="topic-badge ${module.topic}">${module.topicName}</span>
                </div>
            `;
        }).join('');

        container.innerHTML = html;
    }

    renderTopics() {
        const container = document.getElementById('topicsList');
        if (!container || !this.dataLoader.ganttData) return;

        const allModules = [];
        
        ['topic1', 'topic2'].forEach(topicKey => {
            const topic = this.dataLoader.ganttData.topics[topicKey];
            topic.modules.forEach(module => {
                allModules.push({
                    ...module,
                    topic: topicKey,
                    topicName: topic.name
                });
            });
        });

        this.currentTopics = allModules;
        this.renderTopicsList(allModules);
        this.setupTopicsControls();
    }

    renderTopicsList(modules) {
        const container = document.getElementById('topicsList');
        if (!container) return;

        const currentDay = this.dataLoader.getCurrentDay();

        const html = modules.map(module => {
            const isCompleted = this.dataLoader.isModuleCompleted(module.name, module.topic);
            const isActive = currentDay >= module.startDay && currentDay <= module.endDay;
            
            let status = 'not-started';
            let statusText = 'Not Started';
            
            if (isCompleted) {
                status = 'completed';
                statusText = 'Completed';
            } else if (isActive) {
                status = 'in-progress';
                statusText = 'In Progress';
            } else if (currentDay > module.endDay) {
                status = 'not-started';
                statusText = 'Missed';
            }

            return `
                <div class="topic-card ${isCompleted ? 'completed' : ''}" 
                     data-topic="${module.topic}"
                     data-name="${module.name.toLowerCase()}">
                    <div class="topic-header">
                        <div class="topic-title">${module.name}</div>
                        <span class="topic-status ${status}">${statusText}</span>
                    </div>
                    <div class="topic-dates">
                        ${module.startDate} - ${module.endDate}
                    </div>
                    <div class="topic-duration">${module.duration}</div>
                    <span class="topic-badge ${module.topic}">${module.topicName}</span>
                </div>
            `;
        }).join('');

        container.innerHTML = html;

        // Add click handlers for marking complete
        container.querySelectorAll('.topic-card').forEach(card => {
            card.addEventListener('click', (e) => {
                const moduleName = card.querySelector('.topic-title').textContent;
                const topic = card.dataset.topic;
                
                const completed = this.dataLoader.toggleModuleCompletion(moduleName, topic);
                card.classList.toggle('completed', completed);
                
                const statusSpan = card.querySelector('.topic-status');
                statusSpan.textContent = completed ? 'Completed' : 'In Progress';
                statusSpan.className = `topic-status ${completed ? 'completed' : 'in-progress'}`;
                
                this.updateDashboard();
            });
        });
    }

    setupTopicsControls() {
        // Filter buttons
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                const filter = btn.dataset.filter;
                this.filterTopics(filter);
            });
        });

        // Search input
        const searchInput = document.getElementById('topicSearch');
        searchInput?.addEventListener('input', (e) => {
            this.searchTopics(e.target.value);
        });
    }

    filterTopics(filter) {
        const cards = document.querySelectorAll('.topic-card');
        cards.forEach(card => {
            if (filter === 'all') {
                card.style.display = 'block';
            } else {
                card.style.display = card.dataset.topic === filter ? 'block' : 'none';
            }
        });
    }

    searchTopics(query) {
        const searchLower = query.toLowerCase();
        const cards = document.querySelectorAll('.topic-card');
        
        cards.forEach(card => {
            const name = card.dataset.name;
            card.style.display = name.includes(searchLower) ? 'block' : 'none';
        });
    }

    showLoading() {
        // Remove any existing loading spinner first
        const existing = document.getElementById('appLoading');
        if (existing) {
            existing.remove();
        }
        
        document.body.insertAdjacentHTML('beforeend', `
            <div class="loading" id="appLoading">
                <div class="spinner"></div>
            </div>
        `);
    }

    hideLoading() {
        const loader = document.getElementById('appLoading');
        if (loader) {
            loader.remove();
        }
    }
}

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new App();
});
