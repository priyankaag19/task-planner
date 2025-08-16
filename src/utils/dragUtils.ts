import type { Task, DragState } from '../types/task.types';

export const getDragType = (e: React.MouseEvent, taskElement: HTMLElement): 'move' | 'resize-left' | 'resize-right' => {
  const rect = taskElement.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const width = rect.width;
  
  // Check if click is near the edges for resizing
  if (x < 10) {
    return 'resize-left';
  } else if (x > width - 10) {
    return 'resize-right';
  } else {
    return 'move';
  }
};

export const updateTaskPosition = (
  tasks: Task[],
  dragState: DragState,
  newDate: Date
): Task[] => {
  if (!dragState.taskId || !dragState.originalTask) {
    return tasks;
  }

  return tasks.map(task => {
    if (task.id === dragState.taskId && dragState.originalTask) {
      const originalDuration = dragState.originalTask.endDate.getTime() - dragState.originalTask.startDate.getTime();
      
      if (dragState.dragType === 'move') {
        // Move the entire task
        const newEndDate = new Date(newDate.getTime() + originalDuration);
        return {
          ...task,
          startDate: newDate,
          endDate: newEndDate
        };
      } else if (dragState.dragType === 'resize-left') {
        // Resize from the left side
        return {
          ...task,
          startDate: newDate
        };
      } else if (dragState.dragType === 'resize-right') {
        // Resize from the right side
        return {
          ...task,
          endDate: newDate
        };
      }
    }
    return task;
  });
};

export const createTask = (
  name: string,
  category: Task['category'],
  startDate: Date,
  endDate: Date
): Task => {
  return {
    id: Date.now().toString(),
    name,
    category,
    startDate,
    endDate
  };
};