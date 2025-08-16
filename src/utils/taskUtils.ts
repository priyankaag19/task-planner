import type { Task, TaskFilters } from '../types/task.types';
import { CATEGORY_COLORS } from '../constants/taskCategories';

export const getCategoryColor = (category: string): string => {
  return CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS] || '#2196F3';
};

export const filterTasks = (tasks: Task[], filters: TaskFilters): Task[] => {
  let filtered = tasks;

  // Search filter
  if (filters.searchTerm) {
    filtered = filtered.filter(task =>
      task.name.toLowerCase().includes(filters.searchTerm.toLowerCase())
    );
  }

  // Category filter
  if (filters.categoryFilters.length > 0) {
    filtered = filtered.filter(task =>
      filters.categoryFilters.includes(task.category)
    );
  }

  // Time filter - FLEXIBLE VERSION
  if (filters.timeFilter) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const weeks = parseInt(filters.timeFilter);
    
    // Create range: X weeks before today to X weeks after today
    const startRange = new Date(today);
    startRange.setDate(today.getDate() - (weeks * 7));
    
    const endRange = new Date(today);
    endRange.setDate(today.getDate() + (weeks * 7));
    
    filtered = filtered.filter(task => {
      const taskStart = new Date(task.startDate);
      const taskEnd = new Date(task.endDate);
      
      taskStart.setHours(0, 0, 0, 0);
      taskEnd.setHours(0, 0, 0, 0);
      
      // Show tasks that overlap with the time range
      return (
        (taskStart >= startRange && taskStart <= endRange) ||
        (taskEnd >= startRange && taskEnd <= endRange) ||
        (taskStart <= startRange && taskEnd >= endRange)
      );
    });
  }

  return filtered;
};

export const generateTaskId = (): string => {
  return Date.now().toString() + Math.random().toString(36).substr(2, 9);
};

export const createTask = (
  name: string,
  category: Task['category'],
  startDate: Date,
  endDate: Date
): Task => {
  return {
    id: generateTaskId(),
    name: name.trim(),
    startDate,
    endDate,
    category
  };
};