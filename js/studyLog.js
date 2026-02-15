// Study Log Module
export class StudyLog {
    constructor(dataLoader) {
        this.dataLoader = dataLoader;
        this.entries = this.loadEntries();
        this.currentFilter = 'all';
        this.init();
    }

    init() {
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Add entry button
        document.getElementById('addLogBtn')?.addEventListener('click', () => {
            this.openModal();
        });

        // Close modal
        document.getElementById('closeModal')?.addEventListener('click', () => {
            this.closeModal();
        });

        document.getElementById('cancelLog')?.addEventListener('click', () => {
            this.closeModal();
        });

        // Form submit
        document.getElementById('logForm')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveEntry();
        });

        // Filter buttons
        document.querySelectorAll('.log-filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.log-filter-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.filter;
                this.render();
            });
        });

        // Click outside modal to close
        document.getElementById('logModal')?.addEventListener('click', (e) => {
            if (e.target.id === 'logModal') {
                this.closeModal();
            }
        });
    }

    openModal() {
        const modal = document.getElementById('logModal');
        if (!modal) return;

        // Set default date to today
        const dateInput = document.getElementById('logDate');
        if (dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.value = today;
        }

        // Populate topic dropdown
        this.populateTopicDropdown();

        modal.classList.add('active');
    }

    closeModal() {
        const modal = document.getElementById('logModal');
        if (modal) {
            modal.classList.remove('active');
            document.getElementById('logForm')?.reset();
        }
    }

    populateTopicDropdown() {
        const select = document.getElementById('logTopic');
        if (!select || !this.dataLoader.ganttData) return;

        let html = '<option value="">Select a module...</option>';
        
        ['topic1', 'topic2'].forEach(topicKey => {
            const topic = this.dataLoader.ganttData.topics[topicKey];
            html += `<optgroup label="${topic.name}">`;
            topic.modules.forEach(module => {
                html += `<option value="${topicKey}|||${module.name}">${module.name}</option>`;
            });
            html += '</optgroup>';
        });

        select.innerHTML = html;
    }

    saveEntry() {
        const date = document.getElementById('logDate').value;
        const topicValue = document.getElementById('logTopic').value;
        const hours = parseFloat(document.getElementById('logHours').value);
        const notes = document.getElementById('logNotes').value;

        if (!date || !topicValue || !hours) return;

        const [topic, moduleName] = topicValue.split('|||');

        const entry = {
            id: Date.now(),
            date: date,
            topic: topic,
            moduleName: moduleName,
            hours: hours,
            notes: notes,
            createdAt: new Date().toISOString()
        };

        this.entries.unshift(entry);
        this.saveEntries();
        this.closeModal();
        this.render();
    }

    deleteEntry(id) {
        if (!confirm('Are you sure you want to delete this entry?')) return;
        
        this.entries = this.entries.filter(e => e.id !== id);
        this.saveEntries();
        this.render();
    }

    loadEntries() {
        const saved = localStorage.getItem('studyLogEntries');
        return saved ? JSON.parse(saved) : [];
    }

    saveEntries() {
        localStorage.setItem('studyLogEntries', JSON.stringify(this.entries));
    }

    render() {
        this.renderStats();
        this.renderEntries();
    }

    renderStats() {
        const totalEntries = this.entries.length;
        const totalHours = this.entries.reduce((sum, entry) => sum + entry.hours, 0);
        const streak = this.calculateStreak();

        document.getElementById('totalEntries').textContent = totalEntries;
        document.getElementById('totalHoursLogged').textContent = totalHours.toFixed(1) + 'h';
        document.getElementById('currentStreak').textContent = streak;
    }

    calculateStreak() {
        if (this.entries.length === 0) return 0;

        const sortedDates = [...new Set(this.entries.map(e => e.date))].sort().reverse();
        const today = new Date().toISOString().split('T')[0];
        
        let streak = 0;
        let currentDate = new Date(today);

        for (let i = 0; i < sortedDates.length; i++) {
            const entryDate = sortedDates[i];
            const expectedDate = currentDate.toISOString().split('T')[0];

            if (entryDate === expectedDate) {
                streak++;
                currentDate.setDate(currentDate.getDate() - 1);
            } else if (i === 0 && entryDate < today) {
                // First entry is not today, but might be yesterday
                const yesterday = new Date(today);
                yesterday.setDate(yesterday.getDate() - 1);
                if (entryDate === yesterday.toISOString().split('T')[0]) {
                    streak++;
                    currentDate = new Date(yesterday);
                    currentDate.setDate(currentDate.getDate() - 1);
                } else {
                    break;
                }
            } else {
                break;
            }
        }

        return streak;
    }

    renderEntries() {
        const container = document.getElementById('studyLogEntries');
        if (!container) return;

        const filteredEntries = this.filterEntries();

        if (filteredEntries.length === 0) {
            container.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📝</div>
                    <h3>No study entries yet</h3>
                    <p>Click "Add Entry" to start tracking your learning journey!</p>
                </div>
            `;
            return;
        }

        const html = filteredEntries.map(entry => {
            const date = new Date(entry.date);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            const dayNum = date.getDate();
            const monthYear = date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });

            const topicBadgeClass = entry.topic === 'topic1' ? 'topic1' : 'topic2';

            return `
                <div class="log-entry">
                    <div class="log-date-badge">
                        <div class="log-date-day">${dayName}</div>
                        <div class="log-date-num">${dayNum}</div>
                        <div class="log-date-day">${monthYear}</div>
                    </div>
                    <div class="log-content">
                        <div class="log-topic">
                            ${entry.moduleName}
                            <span class="topic-badge ${topicBadgeClass}">${entry.topic === 'topic1' ? 'Topic 1' : 'Topic 2'}</span>
                        </div>
                        <span class="log-hours">${entry.hours}h</span>
                        ${entry.notes ? `<div class="log-notes">${entry.notes}</div>` : ''}
                    </div>
                    <div class="log-actions">
                        <button class="log-action-btn delete" data-id="${entry.id}">Delete</button>
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = html;

        // Add delete handlers
        container.querySelectorAll('.log-action-btn.delete').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const id = parseInt(e.target.dataset.id);
                this.deleteEntry(id);
            });
        });
    }

    filterEntries() {
        const now = new Date();
        const today = now.toISOString().split('T')[0];

        switch (this.currentFilter) {
            case 'today':
                return this.entries.filter(e => e.date === today);
            
            case 'week':
                const weekAgo = new Date(now);
                weekAgo.setDate(weekAgo.getDate() - 7);
                return this.entries.filter(e => new Date(e.date) >= weekAgo);
            
            case 'month':
                const monthAgo = new Date(now);
                monthAgo.setMonth(monthAgo.getMonth() - 1);
                return this.entries.filter(e => new Date(e.date) >= monthAgo);
            
            default:
                return this.entries;
        }
    }
}
