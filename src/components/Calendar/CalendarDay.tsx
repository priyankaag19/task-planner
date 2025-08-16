import React from 'react';
import { Card, CardContent, Typography, Box } from '@mui/material';
import type { CalendarDayProps } from '../../types/calendar.types';
import { isSameDay, isDateInRange } from '../../utils/dateUtils';
import TaskBar from './TaskBar';

const CalendarDay: React.FC<CalendarDayProps> = ({
  day,
  tasks,
  onMouseDown,
  onMouseMove,
  dragState
}) => {
  const dayTasks = tasks.filter(task =>
    isDateInRange(day.date, task.startDate, task.endDate)
  );

  const showDragOverlay =
    dragState.isDragging &&
    dragState.dragType === 'create' &&
    dragState.startDate &&
    dragState.endDate &&
    isDateInRange(
      day.date,
      dragState.startDate.getTime() <= dragState.endDate.getTime()
        ? dragState.startDate
        : dragState.endDate,
      dragState.startDate.getTime() <= dragState.endDate.getTime()
        ? dragState.endDate
        : dragState.startDate
    );

  return (
    <Box sx={{ width: '100%', height: '100%', flex: 1 }}>
      <Card
        sx={{
          height: '100%',
          cursor: 'pointer',
          bgcolor: !day.isCurrentMonth
            ? 'grey.100'
            : day.isToday
            ? 'primary.50'
            : 'white',
          color: !day.isCurrentMonth ? 'text.disabled' : 'text.primary',
          border: '1px solid',
          borderColor: day.isToday ? 'primary.main' : 'divider',
          borderWidth: day.isToday ? 2 : 1,
          position: 'relative',
          '&:hover': {
            bgcolor: !day.isCurrentMonth
              ? 'grey.100'
              : day.isToday
              ? 'primary.100'
              : 'grey.50'
          }
        }}
        onMouseDown={e => onMouseDown(e, day.date)}
        onMouseMove={e => onMouseMove(e, day.date)}
      >
        <CardContent
          sx={{
            p: 1,
            '&:last-child': { pb: 1 },
            height: '100%',
            display: 'flex',
            flexDirection: 'column'
          }}
        >
          {/* Date number */}
          <Typography
            variant="body2"
            fontWeight={day.isToday ? 'bold' : 'medium'}
            sx={{
              mb: 0.5,
              color: day.isToday ? 'primary.main' : 'inherit'
            }}
          >
            {day.date.getDate()}
          </Typography>

          {/* Tasks */}
          <Box sx={{ flex: 1, overflow: 'hidden' }}>
            {dayTasks.map(task => {
              const isFirstDay = isSameDay(day.date, task.startDate);
              const isLastDay = isSameDay(day.date, task.endDate);
              const isOnlyDay = isFirstDay && isLastDay;

              return (
                <TaskBar
                  key={task.id}
                  task={task}
                  isFirstDay={isFirstDay}
                  isLastDay={isLastDay}
                  isOnlyDay={isOnlyDay}
                />
              );
            })}
          </Box>

          {/* Drag selection overlay */}
          {showDragOverlay && (
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                bgcolor: 'primary.light',
                opacity: 0.5,
                borderRadius: 1,
                pointerEvents: 'none'
              }}
            />
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default CalendarDay;
