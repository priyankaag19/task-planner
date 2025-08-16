import React from 'react';
import { Box, Typography } from '@mui/material';
import type { Task, DragState } from '../../types/task.types';

interface CalendarGridProps {
  currentDate: Date;
  tasks: Task[];
  onMouseDown: (e: React.MouseEvent, date: Date) => void;
  onMouseMove: (e: React.MouseEvent, date: Date) => void;
  onMouseUp: (e: React.MouseEvent) => void;
  onMouseLeave?: () => void;
  dragState: DragState;
}

const CalendarGrid: React.FC<CalendarGridProps> = ({
  currentDate,
  tasks,
  onMouseDown,
  onMouseMove,
  onMouseUp,
  onMouseLeave,
  dragState
}) => {
  // Generate calendar days for the month
  const generateCalendarDays = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days: (Date | null)[] = [];

    // Empty cells before first day
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }

    // All days of month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }

    // Fill until full 6 weeks (42 cells)
    while (days.length < 42) {
      days.push(null);
    }

    return days;
  };

  const calendarDays = generateCalendarDays();
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getTasksForDate = (date: Date) => {
    return tasks.filter(task => {
      const taskStart = new Date(task.startDate);
      const taskEnd = new Date(task.endDate);
      taskStart.setHours(0, 0, 0, 0);
      taskEnd.setHours(0, 0, 0, 0);
      date.setHours(0, 0, 0, 0);
      return date >= taskStart && date <= taskEnd;
    });
  };

  const isInDragSelection = (date: Date) => {
    if (
      !dragState.isDragging ||
      dragState.dragType !== 'create' ||
      !dragState.startDate ||
      !dragState.endDate
    ) {
      return false;
    }

    const start =
      dragState.startDate.getTime() <= dragState.endDate.getTime()
        ? dragState.startDate
        : dragState.endDate;
    const end =
      dragState.startDate.getTime() <= dragState.endDate.getTime()
        ? dragState.endDate
        : dragState.startDate;

    return date >= start && date <= end;
  };

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: 'repeat(7, 1fr)',  
        gridTemplateRows: '40px repeat(6, 1fr)', 
        gap: 1,
        width: '100%',
        height: '100%'
      }}
      onMouseLeave={onMouseLeave}
    >
      {/* Weekday headers */}
      {weekDays.map(day => (
        <Box
          key={day}
          sx={{
            p: 1,
            textAlign: 'center',
            fontWeight: 'bold',
            bgcolor: '#f0f0f0',
            borderRadius: 1
          }}
        >
          <Typography variant="body2">{day}</Typography>
        </Box>
      ))}

      {/* Calendar days (42 cells) */}
      {calendarDays.map((date, index) => (
        <Box
          key={index}
          sx={{
            width: '100%',
            height: '100%',           
            display: 'flex',
            flexDirection: 'column',
            p: 1,
            border: '1px solid #e0e0e0',
            borderRadius: 1,
            cursor: date ? 'pointer' : 'default',
            bgcolor: date && isInDragSelection(date) ? '#e3f2fd' : 'white',
            opacity: date ? 1 : 0.3,
            userSelect: 'none',
            '&:hover': date
              ? { bgcolor: '#f5f5f5' }
              : {}
          }}
          onMouseDown={date ? e => onMouseDown(e, date) : undefined}
          onMouseMove={date ? e => onMouseMove(e, date) : undefined}
          onMouseUp={date ? onMouseUp : undefined}
        >
          {date && (
            <>
              {/* Day number */}
              <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
                {date.getDate()}
              </Typography>

              {/* Tasks */}
              <Box sx={{ flex: 1, overflow: 'hidden' }}>
                {getTasksForDate(date).map(task => (
                  <Box
                    key={task.id}
                    data-task-id={task.id}
                    sx={{
                      p: 0.5,
                      mb: 0.5,
                      bgcolor: getCategoryColor(task.category),
                      borderRadius: 0.5,
                      cursor: 'move',
                      fontSize: '0.75rem',
                      color: 'white',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap'
                    }}
                  >
                    {task.name}
                  </Box>
                ))}
              </Box>
            </>
          )}
        </Box>
      ))}
    </Box>
  );
};

// Category colors
const getCategoryColor = (category: Task['category']) => {
  const colors: Record<Task['category'], string> = {
    'To Do': '#f44336',
    'In Progress': '#ff9800',
    'Review': '#2196f3',
    'Completed': '#4caf50'
  };
  return colors[category] || '#757575';
};

export default CalendarGrid;

