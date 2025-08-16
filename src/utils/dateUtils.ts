import type { CalendarDay } from '../types/task.types';

export const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

export const isDateInRange = (date: Date, startDate: Date, endDate: Date): boolean => {
  const dateTime = date.getTime();
  const startTime = startDate.getTime();
  const endTime = endDate.getTime();
  return dateTime >= startTime && dateTime <= endTime;
};

export const getDaysInMonth = (date: Date): CalendarDay[] => {
  const year = date.getFullYear();
  const month = date.getMonth();
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const daysInMonth = lastDay.getDate();
  const startingDayOfWeek = firstDay.getDay();
  const today = new Date();

  const days: CalendarDay[] = [];
  
  // Add previous month's days to fill the first week
  for (let i = startingDayOfWeek - 1; i >= 0; i--) {
    const prevDate = new Date(year, month, -i);
    days.push({ 
      date: prevDate, 
      isCurrentMonth: false,
      isToday: isSameDay(prevDate, today),
      tasks: []
    });
  }
  
  // Add current month's days
  for (let day = 1; day <= daysInMonth; day++) {
    const currentDate = new Date(year, month, day);
    days.push({ 
      date: currentDate, 
      isCurrentMonth: true,
      isToday: isSameDay(currentDate, today),
      tasks: []
    });
  }
  
  // Add next month's days to fill the last week
  const remainingDays = 42 - days.length; // 6 weeks × 7 days
  for (let day = 1; day <= remainingDays; day++) {
    const nextDate = new Date(year, month + 1, day);
    days.push({ 
      date: nextDate, 
      isCurrentMonth: false,
      isToday: isSameDay(nextDate, today),
      tasks: []
    });
  }
  
  return days;
};

export const formatDateString = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const addDays = (date: Date, days: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
};

export const addWeeks = (date: Date, weeks: number): Date => {
  return addDays(date, weeks * 7);
};