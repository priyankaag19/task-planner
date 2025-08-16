import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import type { Task, TaskCategory } from '../../types/task.types';
import { TASK_CATEGORIES } from '../../constants/taskCategories';

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (name: string, category: TaskCategory) => void;
  initialData?: {
    startDate: Date;
    endDate: Date;
    task?: Task;
  };
}

const TaskModal: React.FC<TaskModalProps> = ({
  open,
  onClose,
  onSave,
  initialData
}) => {
  const [taskName, setTaskName] = useState('');
  const [taskCategory, setTaskCategory] = useState<TaskCategory>('To Do');

  useEffect(() => {
    if (open) {
      if (initialData?.task) {
        setTaskName(initialData.task.name);
        setTaskCategory(initialData.task.category);
      } else {
        setTaskName('');
        setTaskCategory('To Do');
      }
    }
  }, [open, initialData]);

  const handleSave = () => {
    if (taskName.trim()) {
      onSave(taskName.trim(), taskCategory);
      handleClose();
    }
  };

  const handleClose = () => {
    setTaskName('');
    setTaskCategory('To Do');
    onClose();
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && taskName.trim()) {
      handleSave();
    }
  };

  return (
    <Dialog 
      open={open} 
      onClose={handleClose} 
      maxWidth="sm" 
      fullWidth
      PaperProps={{
        sx: { borderRadius: 2 }
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        {initialData?.task ? 'Edit Task' : 'Create New Task'}
      </DialogTitle>
      
      <DialogContent sx={{ pt: 2 }}>
        <TextField
          fullWidth
          label="Task Name"
          value={taskName}
          onChange={(e) => setTaskName(e.target.value)}
          onKeyPress={handleKeyPress}
          margin="normal"
          autoFocus
          variant="outlined"
          placeholder="Enter task name..."
          helperText={`${taskName.length}/100 characters`}
          inputProps={{ maxLength: 100 }}
        />
        
        <FormControl fullWidth margin="normal">
          <InputLabel>Category</InputLabel>
          <Select
            value={taskCategory}
            label="Category"
            onChange={(e) => setTaskCategory(e.target.value as TaskCategory)}
          >
            {TASK_CATEGORIES.map(category => (
              <MenuItem key={category} value={category}>
                {category}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </DialogContent>
      
      <DialogActions sx={{ p: 3, pt: 2 }}>
        <Button 
          onClick={handleClose}
          color="inherit"
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSave}
          variant="contained"
          disabled={!taskName.trim()}
        >
          {initialData?.task ? 'Update Task' : 'Create Task'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskModal;