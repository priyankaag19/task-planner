import React from 'react';
import { Box, Typography } from '@mui/material';
import type { TaskBarProps } from '../../types/calendar.types';
import { getCategoryColor } from '../../utils/taskUtils';

const TaskBar: React.FC<TaskBarProps> = ({ 
  task, 
  isFirstDay, 
  isLastDay, 
  isOnlyDay 
}) => {
  const borderRadius = isOnlyDay ? 1 : 
                      isFirstDay ? '4px 0 0 4px' : 
                      isLastDay ? '0 4px 4px 0' : 0;

  return (
    <Box
      data-task-id={task.id}
      sx={{
        bgcolor: getCategoryColor(task.category),
        color: 'white',
        fontSize: '0.75rem',
        p: 0.5,
        mb: 0.5,
        cursor: 'grab',
        userSelect: 'none',
        borderRadius,
        '&:active': {
          cursor: 'grabbing'
        },
        '&:hover': {
          opacity: 0.9
        }
      }}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {isFirstDay && (
        <Typography 
          variant="caption" 
          fontWeight="medium" 
          sx={{ color: 'inherit' }}
        >
          {task.name}
        </Typography>
      )}
    </Box>
  );
};

export default TaskBar;