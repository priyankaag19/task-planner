# Month View Task Planner

A comprehensive task management application built with React, TypeScript, and Material-UI. Features drag & drop functionality, task scheduling, filtering, and real-time search capabilities.

## 🚀 Features

### ✅ Core Functionality
- **Drag to Create Tasks**: Drag across multiple days to create tasks spanning multiple dates
- **Task Management**: Move tasks by dragging, resize by dragging edges
- **Categories**: Organize tasks into To Do, In Progress, Review, and Completed
- **Real-time Search**: Search tasks by name with live filtering
- **Advanced Filtering**: Filter by categories and time ranges (1-3 weeks)
- **Visual Feedback**: Live drag selection and task manipulation

### 🎨 UI Features
- Clean Material Design interface
- Responsive calendar grid
- Color-coded task categories
- Today's date highlighting
- Smooth drag & drop interactions
- Modal dialogs for task creation

## 📦 Tech Stack

- **React 18** with TypeScript
- **Material-UI (MUI)** for components and theming
- **Lucide React** for icons
- **Vite** for fast development and building
- **Date utilities** with native JavaScript Date API

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

```

## 🎯 Usage Guide

### Creating Tasks
1. **Drag Selection**: Click and drag across calendar days to select a date range
2. **Modal Input**: Enter task name and select category in the popup modal
3. **Task Creation**: Click "Create Task" to add the task to your calendar

### Managing Tasks
- **Move Tasks**: Drag task bars to move them to different dates
- **Resize Tasks**: Drag the left or right edges to adjust start/end dates
- **Visual Feedback**: See real-time updates while dragging

### Filtering & Search
- **Search**: Use the search box to find tasks by name (real-time)
- **Category Filter**: Check/uncheck categories to show/hide specific types
- **Time Filter**: Select date ranges (1-3 weeks) or view all tasks
- **Combined Filters**: All filters work together cumulatively

```

## 📝 Component Architecture

### Main Components
- **TaskPlanner**: Root component managing all state and interactions
- **Calendar Grid**: Material-UI Grid system for day layout
- **Task Bars**: Custom styled boxes representing tasks
- **Modal Dialog**: MUI Dialog for task creation
- **Filter Sidebar**: Search and filtering controls

### State Management
- **Local State**: Using React hooks (useState, useRef)
- **Task Storage**: In-memory array of task objects
- **Drag State**: Tracking drag operations and visual feedback

### Event Handling
- **Mouse Events**: Custom drag & drop implementation
- **Form Events**: Task creation and filtering
- **Real-time Updates**: Live search and filter application

## 🔮 Future Enhancements

- [ ] Month navigation (Previous/Next month)
- [ ] Local storage persistence
- [ ] Task editing and deletion
- [ ] Due date reminders
- [ ] Export/Import functionality
- [ ] Mobile responsive improvements
- [ ] Keyboard shortcuts
- [ ] Task priority levels
- [ ] Collaboration features

