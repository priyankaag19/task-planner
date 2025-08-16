export interface Task {
  id: string;
  name: string;
  startDate: Date;
  endDate: Date;
  category: TaskCategory;
  description?: string;
  priority?: TaskPriority;
}

export type TaskCategory = 'To Do' | 'In Progress' | 'Review' | 'Completed';

export type TaskPriority = 'Low' | 'Medium' | 'High';

export interface DragState {
  isDragging: boolean;
  dragType: 'create' | 'move' | 'resize-left' | 'resize-right';
  startDate?: Date;
  endDate?: Date;
  taskId?: string;
  originalTask?: Task;
}

export interface TaskFilters {
  searchTerm: string;
  categoryFilters: TaskCategory[];
  timeFilter: string;
}

export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday?: boolean;
  tasks: Task[];
}