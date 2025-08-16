import type { TaskCategory } from '../types/task.types';

export const TASK_CATEGORIES: TaskCategory[] = [
  'To Do',
  'In Progress',
  'Review',
  'Completed'
];

export const CATEGORY_COLORS: Record<TaskCategory, string> = {
  'To Do': '#2196F3',
  'In Progress': '#1976D2',
  'Review': '#1565C0',
  'Completed': '#0D47A1'
};

export const TIME_FILTER_OPTIONS = [
  { value: '1', label: 'Tasks within 1 week' },
  { value: '2', label: 'Tasks within 2 weeks' },
  { value: '3', label: 'Tasks within 3 weeks' },
  { value: '', label: 'All tasks' }
];

export const DAYS_OF_WEEK = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];