import { useState, useMemo } from 'react';
import { getDaysInMonth } from '../utils/dateUtils';

export const useCalendar = (initialDate?: Date) => {
  const [currentDate, setCurrentDate] = useState(initialDate || new Date(2025, 7));

  const days = useMemo(() => {
    return getDaysInMonth(currentDate);
  }, [currentDate]);

  const goToPreviousMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };

  const goToNextMonth = () => {
    setCurrentDate(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentDate(new Date(today.getFullYear(), today.getMonth(), 1));
  };

  const monthName = currentDate.toLocaleString('default', { 
    month: 'long', 
    year: 'numeric' 
  });

  return {
    currentDate,
    days,
    monthName,
    goToPreviousMonth,
    goToNextMonth,
    goToToday,
    setCurrentDate
  };
};