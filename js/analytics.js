// Analytics Module
export class Analytics {
    constructor(dataLoader) {
        this.dataLoader = dataLoader;
        this.charts = {};
    }

    render() {
        this.renderWeeklyHoursChart();
        this.renderTimeDistributionChart();
        this.renderModuleProgressChart();
        this.renderCompletionStats();
    }

    renderWeeklyHoursChart() {
        const canvas = document.getElementById('weeklyHoursChart');
        if (!canvas || !this.dataLoader.ganttData) return;

        // Destroy existing chart
        if (this.charts.weeklyHours) {
            this.charts.weeklyHours.destroy();
        }

        const ctx = canvas.getContext('2d');
        const weeklyHours = this.dataLoader.calculateWeeklyStudyHours();
        
        // Generate data for all 11 weeks
        const weeks = Array.from({ length: 11 }, (_, i) => `Week ${i + 1}`);
        const hours = Array.from({ length: 11 }, () => weeklyHours);

        this.charts.weeklyHours = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: weeks,
                datasets: [{
                    label: 'Study Hours',
                    data: hours,
                    backgroundColor: '#3b82f6',
                    borderColor: '#2563eb',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Hours'
                        }
                    }
                }
            }
        });
    }

    renderTimeDistributionChart() {
        const canvas = document.getElementById('timeDistributionChart');
        if (!canvas || !this.dataLoader.routineData) return;

        if (this.charts.timeDistribution) {
            this.charts.timeDistribution.destroy();
        }

        const ctx = canvas.getContext('2d');
        
        // Calculate time distribution from routine
        const distribution = this.calculateTimeDistribution();

        this.charts.timeDistribution = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: Object.keys(distribution),
                datasets: [{
                    data: Object.values(distribution),
                    backgroundColor: [
                        '#3b82f6', // Study
                        '#f59e0b', // Work
                        '#10b981', // Family
                        '#ef4444', // Workout
                        '#8b5cf6'  // Other
                    ]
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                }
            }
        });
    }

    renderModuleProgressChart() {
        const canvas = document.getElementById('moduleProgressChart');
        if (!canvas || !this.dataLoader.ganttData) return;

        if (this.charts.moduleProgress) {
            this.charts.moduleProgress.destroy();
        }

        const ctx = canvas.getContext('2d');
        const stats = this.dataLoader.getCompletionStats();

        if (!stats) return;

        this.charts.moduleProgress = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Topic 1', 'Topic 2'],
                datasets: [{
                    label: 'Total',
                    data: [stats.topic1Total, stats.topic2Total],
                    backgroundColor: '#e5e7eb'
                }, {
                    label: 'Completed',
                    data: [
                        this.getTopicCompletionCount('topic1'),
                        this.getTopicCompletionCount('topic2')
                    ],
                    backgroundColor: '#10b981'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                scales: {
                    x: {
                        stacked: false
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 1
                        }
                    }
                }
            }
        });
    }

    renderCompletionStats() {
        const container = document.getElementById('completionStats');
        if (!container || !this.dataLoader.ganttData) return;

        const stats = this.dataLoader.getCompletionStats();
        if (!stats) return;

        const currentDay = this.dataLoader.getCurrentDay();
        const totalDays = this.dataLoader.ganttData.timeline.totalDays;
        const daysProgress = Math.round((currentDay / totalDays) * 100);

        container.innerHTML = `
            <div class="stat-row">
                <span class="stat-row-label">Overall Progress</span>
                <span class="stat-row-value">${stats.percentage}%</span>
            </div>
            <div class="stat-row">
                <span class="stat-row-label">Modules Completed</span>
                <span class="stat-row-value">${stats.completed}/${stats.total}</span>
            </div>
            <div class="stat-row">
                <span class="stat-row-label">Days Elapsed</span>
                <span class="stat-row-value">${currentDay}/${totalDays}</span>
            </div>
            <div class="stat-row">
                <span class="stat-row-label">Time Progress</span>
                <span class="stat-row-value">${daysProgress}%</span>
            </div>
            <div class="stat-row">
                <span class="stat-row-label">Weekly Study Hours</span>
                <span class="stat-row-value">${this.dataLoader.calculateWeeklyStudyHours().toFixed(1)}h</span>
            </div>
        `;
    }

    calculateTimeDistribution() {
        const distribution = {
            'Study': 0,
            'Work': 0,
            'Family': 0,
            'Workout': 0,
            'Other': 0
        };

        // Calculate from Monday-Tuesday (2 days)
        this.addScheduleToDistribution(
            this.dataLoader.routineData?.weekdays?.monday_tuesday?.schedule || [],
            distribution,
            2
        );

        // Calculate from Wed-Thu-Fri (3 days)
        this.addScheduleToDistribution(
            this.dataLoader.routineData?.weekdays?.wednesday_thursday_friday?.schedule || [],
            distribution,
            3
        );

        // Calculate from Sat-Sun (2 days)
        this.addScheduleToDistribution(
            this.dataLoader.routineData?.weekend?.saturday_sunday?.schedule || [],
            distribution,
            2
        );

        return distribution;
    }

    addScheduleToDistribution(schedule, distribution, multiplier) {
        schedule.forEach(item => {
            if (item.duration) {
                const hours = this.parseDuration(item.duration);
                const category = this.categorizeActivity(item.activity);
                distribution[category] = (distribution[category] || 0) + (hours * multiplier);
            }
        });
    }

    parseDuration(duration) {
        let hours = 0;
        const durationLower = duration.toLowerCase();
        
        if (durationLower.includes('hr')) {
            const match = durationLower.match(/(\d+(?:\.\d+)?)\s*hr/);
            if (match) hours += parseFloat(match[1]);
        }
        if (durationLower.includes('min')) {
            const match = durationLower.match(/(\d+)\s*min/);
            if (match) hours += parseInt(match[1]) / 60;
        }
        
        return hours;
    }

    categorizeActivity(activity) {
        const activityLower = activity.toLowerCase();
        
        if (activityLower.includes('study')) return 'Study';
        if (activityLower.includes('office') || activityLower.includes('work')) return 'Work';
        if (activityLower.includes('family')) return 'Family';
        if (activityLower.includes('workout') || activityLower.includes('gym')) return 'Workout';
        
        return 'Other';
    }

    getTopicCompletionCount(topic) {
        if (!this.dataLoader.ganttData) return 0;
        
        const modules = this.dataLoader.ganttData.topics[topic].modules;
        let count = 0;
        
        modules.forEach(module => {
            if (this.dataLoader.isModuleCompleted(module.name, topic)) {
                count++;
            }
        });
        
        return count;
    }

    destroy() {
        Object.values(this.charts).forEach(chart => chart.destroy());
        this.charts = {};
    }
}
