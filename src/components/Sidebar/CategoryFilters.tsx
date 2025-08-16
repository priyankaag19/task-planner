import React from 'react';
import { 
  Box, 
  Typography, 
  FormGroup, 
  FormControlLabel, 
  Checkbox 
} from '@mui/material';
import { Filter } from 'lucide-react';
import type { TaskCategory } from '../../types/task.types';
import { TASK_CATEGORIES } from '../../constants/taskCategories';

interface CategoryFiltersProps {
  selectedCategories: TaskCategory[];
  onCategoryToggle: (category: TaskCategory) => void;
}

const CategoryFilters: React.FC<CategoryFiltersProps> = ({
  selectedCategories,
  onCategoryToggle
}) => {
  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Filter size={20} style={{ marginRight: 8 }} />
        <Typography variant="h6" fontWeight="semibold">
          Categories
        </Typography>
      </Box>
      <FormGroup>
        {(TASK_CATEGORIES as TaskCategory[]).map((category) => (
          <FormControlLabel
            key={String(category)}
            control={
              <Checkbox
                checked={selectedCategories.includes(category)}
                onChange={() => onCategoryToggle(category)}
                size="small"
              />
            }
            label={
              <Typography variant="body2">
                {String(category)}
              </Typography>
            }
          />
        ))}
      </FormGroup>
    </Box>
  );
};

export default CategoryFilters;