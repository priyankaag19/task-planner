import { useState, useMemo } from 'react';
import type { Task, TaskFilters, TaskCategory } from '../types/task.types';
import { filterTasks } from '../utils/taskUtils';

export const useTaskFilters = (tasks: Task[]) => {
  const [filters, setFilters] = useState<TaskFilters>({
    searchTerm: '',
    categoryFilters: [],
    timeFilter: ''
  });

  const filteredTasks = useMemo(() => {
    return filterTasks(tasks, filters);
  }, [tasks, filters]);

  const updateSearchTerm = (searchTerm: string) => {
    setFilters(prev => ({ ...prev, searchTerm }));
  };

  const toggleCategoryFilter = (category: TaskCategory) => {
    setFilters(prev => ({
      ...prev,
      categoryFilters: prev.categoryFilters.includes(category)
        ? prev.categoryFilters.filter(c => c !== category)
        : [...prev.categoryFilters, category]
    }));
  };

  const setTimeFilter = (timeFilter: string) => {
    setFilters(prev => ({ ...prev, timeFilter }));
  };

  return {
    filters,
    filteredTasks,
    updateSearchTerm,
    toggleCategoryFilter,
    setTimeFilter
  };
};