import { useState, useCallback, useRef } from 'react';
import type { Task, DragState } from '../types/task.types';
import { getDragType, updateTaskPosition } from '../utils/dragUtils';

interface UseDragAndDropProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  onCreateTask: (startDate: Date, endDate: Date) => void;
}

export const useDragAndDrop = ({ tasks, setTasks, onCreateTask }: UseDragAndDropProps) => {
  const [dragState, setDragState] = useState<DragState>({
    isDragging: false,
    dragType: 'create'
  });
  
  // Use ref to track if we're currently dragging to prevent event conflicts
  const isDraggingRef = useRef(false);

  const handleMouseDown = useCallback((e: React.MouseEvent, date: Date) => {
    e.preventDefault();
    e.stopPropagation();
    
    const target = e.target as HTMLElement;
    const taskElement = target.closest('[data-task-id]') as HTMLElement | null;
    
    isDraggingRef.current = true;
    
    if (taskElement) {
      const taskId = taskElement.getAttribute('data-task-id');
      
      if (!taskId) return;
      
      const task = tasks.find(t => t.id === taskId);
      if (!task) return;

      const dragType = getDragType(e, taskElement);
      
      setDragState({
        isDragging: true,
        dragType,
        taskId,
        originalTask: { ...task },
        startDate: date,
        endDate: date
      });
    } else {
      // Creating new task
      setDragState({
        isDragging: true,
        dragType: 'create',
        startDate: date,
        endDate: date
      });
    }
  }, [tasks]);

  const handleMouseMove = useCallback((e: React.MouseEvent, date: Date) => {
    // Only handle mouse move if we're actually dragging
    if (!isDraggingRef.current || !dragState.isDragging) return;
    
    e.preventDefault();
    e.stopPropagation();

    if (dragState.dragType === 'create') {
      // Update the end date for task creation
      setDragState(prev => ({
        ...prev,
        endDate: date
      }));
    } else if (dragState.originalTask && dragState.taskId) {
      // Update task position
      const updatedTasks = updateTaskPosition(tasks, dragState, date);
      setTasks(updatedTasks);
    }
  }, [dragState, tasks, setTasks]);

  const handleMouseUp = useCallback((e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    
    e.preventDefault();
    e.stopPropagation();
    
    isDraggingRef.current = false;

    if (dragState.isDragging && dragState.dragType === 'create' &&
        dragState.startDate && dragState.endDate) {
      
      // Ensure start date is before end date
      const startDate = dragState.startDate.getTime() <= dragState.endDate.getTime()
        ? dragState.startDate
        : dragState.endDate;
      const endDate = dragState.startDate.getTime() <= dragState.endDate.getTime()
        ? dragState.endDate
        : dragState.startDate;
      
      onCreateTask(startDate, endDate);
    }
    
    // Reset drag state
    setDragState({
      isDragging: false,
      dragType: 'create'
    });
  }, [dragState, onCreateTask]);

  // Add mouse leave handler to handle cases where mouse leaves the calendar area
  const handleMouseLeave = useCallback(() => {
    if (isDraggingRef.current) {
      isDraggingRef.current = false;
      setDragState({
        isDragging: false,
        dragType: 'create'
      });
    }
  }, []);

  return {
    dragState,
    handleMouseDown,
    handleMouseMove,
    handleMouseUp,
    handleMouseLeave
  };
};