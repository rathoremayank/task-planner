// Calendar Module
export class Calendar {
    constructor(dataLoader) {
        this.dataLoader = dataLoader;
        this.currentDate = new Date();
        this.init();
    }

    init() {
        document.getElementById('prevMonth')?.addEventListener('click', () => {
            this.changeMonth(-1);
        });
        
        document.getElementById('nextMonth')?.addEventListener('click', () => {
            this.changeMonth(1);
        });
    }

    changeMonth(offset) {
        this.currentDate.setMonth(this.currentDate.getMonth() + offset);
        this.render();
    }

    render() {
        const monthHeader = document.getElementById('currentMonth');
        const grid = document.getElementById('calendarGrid');
        
        if (!monthHeader || !grid || !this.dataLoader.ganttData) return;

        const year = this.currentDate.getFullYear();
        const month = this.currentDate.getMonth();
        
        // Update header
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
                           'July', 'August', 'September', 'October', 'November', 'December'];
        monthHeader.textContent = `${monthNames[month]} ${year}`;

        // Build calendar
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const prevLastDay = new Date(year, month, 0);
        
        const startingDayOfWeek = firstDay.getDay();
        const totalDaysInMonth = lastDay.getDate();
        const prevTotalDays = prevLastDay.getDate();

        let html = '';

        // Day headers
        const dayHeaders = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        dayHeaders.forEach(day => {
            html += `<div class="calendar-header">${day}</div>`;
        });

        // Previous month days
        for (let i = startingDayOfWeek - 1; i >= 0; i--) {
            const day = prevTotalDays - i;
            const date = new Date(year, month - 1, day);
            html += this.renderDay(date, true);
        }

        // Current month days
        for (let day = 1; day <= totalDaysInMonth; day++) {
            const date = new Date(year, month, day);
            html += this.renderDay(date, false);
        }

        // Next month days
        const remainingDays = 42 - (startingDayOfWeek + totalDaysInMonth);
        for (let day = 1; day <= remainingDays; day++) {
            const date = new Date(year, month + 1, day);
            html += this.renderDay(date, true);
        }

        grid.innerHTML = html;
    }

    renderDay(date, isOtherMonth) {
        const today = new Date();
        const isToday = date.toDateString() === today.toDateString();
        
        const dayNumber = date.getDate();
        const modules = this.getModulesForDate(date);
        const dayType = this.getDayType(date);
        const dayTypeIcon = this.getDayTypeIcon(dayType);

        const classes = ['calendar-day'];
        if (isOtherMonth) classes.push('other-month');
        if (isToday) classes.push('today');

        let modulesHtml = '';
        modules.forEach(module => {
            const topicClass = module.topic === 'topic1' ? 'topic1' : 'topic2';
            modulesHtml += `<div class="calendar-module ${topicClass}">${module.name}</div>`;
        });

        return `
            <div class="${classes.join(' ')}" data-date="${date.toISOString()}">
                <div class="calendar-date">${dayNumber}</div>
                <div class="calendar-day-type">${dayTypeIcon}</div>
                <div class="calendar-content">
                    ${modulesHtml}
                </div>
            </div>
        `;
    }

    getModulesForDate(date) {
        if (!this.dataLoader.ganttData) return [];

        const startDate = new Date(this.dataLoader.ganttData.timeline.startDate);
        const diffTime = date - startDate;
        const dayNumber = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

        const modules = [];
        
        ['topic1', 'topic2'].forEach(topicKey => {
            const topic = this.dataLoader.ganttData.topics[topicKey];
            topic.modules.forEach(module => {
                if (dayNumber >= module.startDay && dayNumber <= module.endDay) {
                    modules.push({
                        ...module,
                        topic: topicKey
                    });
                }
            });
        });

        return modules;
    }

    getDayType(date) {
        const day = date.getDay();
        
        if (day === 1 || day === 2) return 'office';
        if (day === 0 || day === 6) return 'weekend';
        return 'study';
    }

    getDayTypeIcon(dayType) {
        const icons = {
            office: '💼',
            study: '📚',
            weekend: '🏠'
        };
        return icons[dayType] || '';
    }
}
