// Routine Viewer Module
export class RoutineViewer {
    constructor(dataLoader) {
        this.dataLoader = dataLoader;
        this.currentRoutine = 'monday_tuesday';
        this.init();
    }

    init() {
        const tabs = document.querySelectorAll('.tab-btn');
        tabs.forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.switchRoutine(e.target.dataset.routine);
            });
        });
    }

    switchRoutine(routineKey) {
        this.currentRoutine = routineKey;
        
        // Update active tab
        document.querySelectorAll('.tab-btn').forEach(tab => {
            tab.classList.toggle('active', tab.dataset.routine === routineKey);
        });
        
        this.render();
    }

    render() {
        const container = document.getElementById('routineTimeline');
        if (!container || !this.dataLoader.routineData) return;

        let routine;
        if (this.currentRoutine === 'saturday_sunday') {
            routine = this.dataLoader.routineData.weekend?.saturday_sunday;
        } else {
            routine = this.dataLoader.routineData.weekdays?.[this.currentRoutine];
        }
        
        if (!routine || !routine.schedule) return;

        // Get today's date for display
        const today = new Date();
        const dateStr = today.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        // Create header with date info
        const dayTypeNames = {
            'monday_tuesday': 'Office Days',
            'wednesday_thursday_friday': 'Study Days',
            'saturday_sunday': 'Weekend Days'
        };

        const headerHTML = `
            <div class="routine-header">
                <div class="routine-date-info">
                    <div class="routine-day-type">${dayTypeNames[this.currentRoutine]}</div>
                    <div class="routine-current-date">Today: ${dateStr}</div>
                </div>
            </div>
        `;

        const html = routine.schedule.map(item => {
            const category = this.categorizeActivity(item.activity);
            
            return `
                <div class="timeline-item" data-category="${category}">
                    <div class="timeline-time">${item.time}</div>
                    <div class="timeline-content">
                        <div class="timeline-activity">${item.activity}</div>
                        <div class="timeline-meta">
                            ${item.duration ? `<span class="timeline-duration">${item.duration}</span>` : ''}
                            ${item.notes ? `<span class="timeline-notes">${item.notes}</span>` : ''}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        container.innerHTML = headerHTML + html;
    }

    categorizeActivity(activity) {
        const activityLower = activity.toLowerCase();
        
        if (activityLower.includes('study')) return 'study';
        if (activityLower.includes('office') || activityLower.includes('work')) return 'work';
        if (activityLower.includes('family')) return 'family';
        if (activityLower.includes('workout') || activityLower.includes('gym')) return 'workout';
        if (activityLower.includes('travel')) return 'travel';
        
        return 'other';
    }

    getDayType(date) {
        const day = date.getDay(); // 0 = Sunday, 6 = Saturday
        
        if (day === 1 || day === 2) return 'monday_tuesday';
        if (day === 0 || day === 6) return 'saturday_sunday';
        return 'wednesday_thursday_friday';
    }

    getRoutineForDate(date) {
        const dayType = this.getDayType(date);
        if (dayType === 'saturday_sunday') {
            return this.dataLoader.routineData?.weekend?.saturday_sunday;
        }
        return this.dataLoader.routineData?.weekdays?.[dayType];
    }
}
