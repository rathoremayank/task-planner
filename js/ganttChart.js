// Gantt Chart Module
export class GanttChart {
    constructor(dataLoader) {
        this.dataLoader = dataLoader;
        this.init();
    }

    init() {
        // Module click handler will be added during render
    }

    render() {
        const container = document.getElementById('ganttChart');
        if (!container || !this.dataLoader.ganttData) return;

        const ganttData = this.dataLoader.ganttData;
        const totalDays = ganttData.timeline.totalDays;
        const currentDay = this.dataLoader.getCurrentDay();

        let html = '';

        // Render Topic 1
        html += this.renderTrack('topic1', ganttData.topics.topic1, totalDays, currentDay);
        
        // Render Topic 2
        html += this.renderTrack('topic2', ganttData.topics.topic2, totalDays, currentDay);

        container.innerHTML = html;

        // Add click handlers
        this.addEventListeners();
    }

    renderTrack(topicKey, topic, totalDays, currentDay) {
        const modules = topic.modules.map(module => {
            const startPercent = ((module.startDay - 1) / totalDays) * 100;
            const duration = module.endDay - module.startDay + 1;
            const widthPercent = (duration / totalDays) * 100;
            const isCompleted = this.dataLoader.isModuleCompleted(module.name, topicKey);

            return `
                <div class="gantt-bar ${topicKey} ${isCompleted ? 'completed' : ''}"
                     style="left: ${startPercent}%; width: ${widthPercent}%;"
                     data-module="${module.name}"
                     data-topic="${topicKey}"
                     data-start="${module.startDate}"
                     data-end="${module.endDate}"
                     data-duration="${module.duration}"
                     title="${module.name}">
                    ${module.name}
                </div>
            `;
        }).join('');

        const todayPercent = ((currentDay - 1) / totalDays) * 100;

        return `
            <div class="gantt-row">
                <div class="gantt-label">${topic.name}</div>
                <div class="gantt-timeline">
                    ${modules}
                    <div class="gantt-today" style="left: ${todayPercent}%;"></div>
                </div>
            </div>
        `;
    }

    addEventListeners() {
        const bars = document.querySelectorAll('.gantt-bar');
        bars.forEach(bar => {
            bar.addEventListener('click', (e) => {
                const module = e.target.dataset.module;
                const topic = e.target.dataset.topic;
                
                const completed = this.dataLoader.toggleModuleCompletion(module, topic);
                e.target.classList.toggle('completed', completed);
                
                // Update analytics
                if (window.app?.analytics) {
                    window.app.analytics.render();
                }
                
                // Update dashboard stats
                if (window.app?.updateDashboard) {
                    window.app.updateDashboard();
                }
            });

            // Tooltip on hover
            bar.addEventListener('mouseenter', (e) => {
                this.showTooltip(e);
            });

            bar.addEventListener('mouseleave', () => {
                this.hideTooltip();
            });
        });
    }

    showTooltip(e) {
        const bar = e.target;
        const tooltip = document.createElement('div');
        tooltip.className = 'tooltip show';
        tooltip.innerHTML = `
            <strong>${bar.dataset.module}</strong><br>
            ${bar.dataset.start} to ${bar.dataset.end}<br>
            Duration: ${bar.dataset.duration}
        `;
        
        document.body.appendChild(tooltip);
        
        const rect = bar.getBoundingClientRect();
        tooltip.style.left = `${rect.left + rect.width / 2 - tooltip.offsetWidth / 2}px`;
        tooltip.style.top = `${rect.top - tooltip.offsetHeight - 10}px`;
        
        this.currentTooltip = tooltip;
    }

    hideTooltip() {
        if (this.currentTooltip) {
            this.currentTooltip.remove();
            this.currentTooltip = null;
        }
    }
}
