// Data Loader Module
export class DataLoader {
    constructor() {
        this.routineData = null;
        this.ganttData = null;
        this.progress = this.loadProgress();
    }

    async loadRoutineData() {
        try {
            const response = await fetch('data/routine-data.json');
            if (!response.ok) {
                throw new Error(`Failed to load routine data: ${response.status} ${response.statusText}`);
            }
            this.routineData = await response.json();
            console.log('Routine data loaded successfully');
            return this.routineData;
        } catch (error) {
            console.error('Error loading routine data:', error);
            throw error;
        }
    }

    async loadGanttData() {
        try {
            const response = await fetch('data/topics-gantt.json');
            if (!response.ok) {
                throw new Error(`Failed to load gantt data: ${response.status} ${response.statusText}`);
            }
            this.ganttData = await response.json();
            console.log('Gantt data loaded successfully');
            return this.ganttData;
        } catch (error) {
            console.error('Error loading gantt data:', error);
            throw error;
        }
    }

    async loadAllData() {
        await Promise.all([
            this.loadRoutineData(),
            this.loadGanttData()
        ]);
        return {
            routine: this.routineData,
            gantt: this.ganttData
        };
    }

    // Progress Management
    loadProgress() {
        const saved = localStorage.getItem('learningProgress');
        return saved ? JSON.parse(saved) : {
            completedModules: [],
            notes: {},
            lastVisit: new Date().toISOString()
        };
    }

    saveProgress() {
        this.progress.lastVisit = new Date().toISOString();
        localStorage.setItem('learningProgress', JSON.stringify(this.progress));
    }

    toggleModuleCompletion(moduleName, topic) {
        const key = `${topic}-${moduleName}`;
        const index = this.progress.completedModules.indexOf(key);
        
        if (index > -1) {
            this.progress.completedModules.splice(index, 1);
        } else {
            this.progress.completedModules.push(key);
        }
        
        this.saveProgress();
        return index === -1; // Return true if completed, false if uncompleted
    }

    isModuleCompleted(moduleName, topic) {
        const key = `${topic}-${moduleName}`;
        return this.progress.completedModules.includes(key);
    }

    getCompletionStats() {
        if (!this.ganttData) return null;
        
        const topic1Modules = this.ganttData.topics.topic1.modules.length;
        const topic2Modules = this.ganttData.topics.topic2.modules.length;
        const totalModules = topic1Modules + topic2Modules;
        const completedCount = this.progress.completedModules.length;
        
        return {
            total: totalModules,
            completed: completedCount,
            percentage: Math.round((completedCount / totalModules) * 100),
            topic1Total: topic1Modules,
            topic2Total: topic2Modules
        };
    }

    // Calculate current day
    getCurrentDay() {
        if (!this.ganttData) return 1;
        
        const startDate = new Date(this.ganttData.timeline.startDate);
        const today = new Date();
        const diffTime = today - startDate;
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        return Math.max(1, Math.min(diffDays, this.ganttData.timeline.totalDays));
    }

    // Get current modules
    getCurrentModules() {
        if (!this.ganttData) return [];
        
        const currentDay = this.getCurrentDay();
        const modules = [];
        
        ['topic1', 'topic2'].forEach(topicKey => {
            const topic = this.ganttData.topics[topicKey];
            topic.modules.forEach(module => {
                if (currentDay >= module.startDay && currentDay <= module.endDay) {
                    modules.push({
                        ...module,
                        topic: topicKey,
                        topicName: topic.name
                    });
                }
            });
        });
        
        return modules;
    }

    // Calculate weekly study hours
    calculateWeeklyStudyHours() {
        if (!this.routineData) return 0;
        
        let totalHours = 0;
        
        // Monday-Tuesday: 2 days
        const monTueStudy = this.extractStudyHours(
            this.routineData.weekdays?.monday_tuesday?.schedule || []
        );
        totalHours += monTueStudy * 2;
        
        // Wednesday-Friday: 3 days
        const wedFriStudy = this.extractStudyHours(
            this.routineData.weekdays?.wednesday_thursday_friday?.schedule || []
        );
        totalHours += wedFriStudy * 3;
        
        // Saturday-Sunday: 2 days
        const weekendStudy = this.extractStudyHours(
            this.routineData.weekend?.saturday_sunday?.schedule || []
        );
        totalHours += weekendStudy * 2;
        
        return totalHours;
    }

    extractStudyHours(schedule) {
        let hours = 0;
        schedule.forEach(item => {
            if (item.activity && item.activity.toLowerCase().includes('study') && item.duration) {
                const duration = item.duration.toLowerCase();
                if (duration.includes('hr')) {
                    const match = duration.match(/(\d+(?:\.\d+)?)\s*hr/);
                    if (match) hours += parseFloat(match[1]);
                }
                if (duration.includes('min')) {
                    const match = duration.match(/(\d+)\s*min/);
                    if (match) hours += parseInt(match[1]) / 60;
                }
            }
        });
        return hours;
    }

    // Theme Management
    loadTheme() {
        return localStorage.getItem('theme') || 'light';
    }

    saveTheme(theme) {
        localStorage.setItem('theme', theme);
    }
}
