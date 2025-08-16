export interface CalendarDay {
  date: Date;
  isCurrentMonth: boolean;
  isToday?: boolean;
}

export interface CalendarGridProps {
  currentDate: Date;
  tasks: Task[];
  onMouseDown: (e: React.MouseEvent, date: Date) => void;
  onMouseMove: (e: React.MouseEvent, date: Date) => void;
  onMouseUp: () => void;
  dragState: DragState;
}

export interface CalendarDayProps {
  day: CalendarDay;
  tasks: Task[];
  onMouseDown: (e: React.MouseEvent, date: Date) => void;
  onMouseMove: (e: React.MouseEvent, date: Date) => void;
  dragState: DragState;
}

export interface TaskBarProps {
  task: Task;
  isFirstDay: boolean;
  isLastDay: boolean;
  isOnlyDay: boolean;
}

import type { Task, DragState } from './task.types';