import React, { useState } from 'react';
import { Box, Typography, Paper, Divider } from '@mui/material';
import { Calendar } from 'lucide-react';
import type { Task } from '../types/task.types';
import { useCalendar } from '../hooks/useCalendar';
import { useTaskFilters } from '../hooks/useTaskFilters';
import { useDragAndDrop } from '../hooks/useDragAndDrop';
import { createTask } from '../utils/taskUtils';
import CalendarGrid from './Calendar/CalendarGrid';
import SearchBox from './Sidebar/SearchBox';
import CategoryFilters from './Sidebar/CategoryFilters';
import TimeFilters from './Sidebar/TimeFilters';
import TaskModal from './Modal/TaskModal';

const TaskPlanner: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [modalData, setModalData] = useState<{ startDate: Date; endDate: Date } | null>(null);

  // Initialize calendar with September 2025
  const { currentDate, monthName } = useCalendar(new Date(2025, 7));

  // Task filters
  const {
    filters,
    filteredTasks,
    updateSearchTerm,
    toggleCategoryFilter,
    setTimeFilter
  } = useTaskFilters(tasks);

  // Handle task creation from drag selection
  const handleCreateTask = (startDate: Date, endDate: Date) => {
    setModalData({ startDate, endDate });
    setShowModal(true);
  };

  // Drag and drop
  const { dragState, handleMouseDown, handleMouseMove, handleMouseUp } = useDragAndDrop({
    tasks: filteredTasks,
    setTasks,
    onCreateTask: handleCreateTask
  });

  // Save task from modal
  const handleTaskSave = (name: string, category: Task['category']) => {
    if (modalData) {
      const newTask = createTask(name, category, modalData.startDate, modalData.endDate);
      setTasks(prev => [...prev, newTask]);
      setShowModal(false);
      setModalData(null);
    }
  };

  // Close modal
  const handleModalClose = () => {
    setShowModal(false);
    setModalData(null);
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', bgcolor: '#f5f5f5' }}>
      {/* Sidebar */}
      <Paper sx={{ width: 320, p: 3, overflowY: 'auto' }}>
        {/* Header */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
          <Calendar style={{ marginRight: 8 }} />
          <Typography variant="h4" component="h2" fontWeight="bold">
            Task Planner
          </Typography>
        </Box>
        
        {/* Search */}
        <SearchBox
          searchTerm={filters.searchTerm}
          onSearchChange={updateSearchTerm}
        />

        {/* Category Filters */}
        <CategoryFilters
          selectedCategories={filters.categoryFilters}
          onCategoryToggle={toggleCategoryFilter}
        />

        <Divider sx={{ my: 2 }} />

        {/* Time Filters */}
        <TimeFilters
          selectedTimeFilter={filters.timeFilter}
          onTimeFilterChange={setTimeFilter}
        />
      </Paper>

      {/* Main Calendar */}
      <Box sx={{ flex: 1, p: 3, width: '100%' }}>   {/* 🔹 ensure calendar section full width */}
        <Paper sx={{ p: 3, height: '100%', width: '100%' }}>   {/* 🔹 ensure paper full width */}
          {/* Calendar Header */}
          <Typography 
            variant="h3" 
            component="h1" 
            textAlign="center" 
            fontWeight="bold" 
            sx={{ mb: 3 }}
          >
            {monthName}
          </Typography>
          
          {/* Calendar Grid */}
          <CalendarGrid
            currentDate={currentDate}
            tasks={filteredTasks}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            dragState={dragState}
          />
        </Paper>
      </Box>

      {/* Task Creation Modal */}
      <TaskModal
        open={showModal}
        onClose={handleModalClose}
        onSave={handleTaskSave}
        initialData={
          modalData
            ? { startDate: modalData.startDate, endDate: modalData.endDate }
            : undefined
        }
      />
    </Box>
  );
};

export default TaskPlanner;
