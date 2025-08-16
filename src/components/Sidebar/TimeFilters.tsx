import React from 'react';
import { 
  Box, 
  Typography, 
  RadioGroup, 
  FormControlLabel, 
  Radio 
} from '@mui/material';
import { TIME_FILTER_OPTIONS } from '../../constants/taskCategories';

interface TimeFiltersProps {
  selectedTimeFilter: string;
  onTimeFilterChange: (timeFilter: string) => void;
}

const TimeFilters: React.FC<TimeFiltersProps> = ({
  selectedTimeFilter,
  onTimeFilterChange
}) => {
  return (
    <Box>
      <Typography variant="h6" fontWeight="semibold" sx={{ mb: 2 }}>
        Time Range
      </Typography>
      <RadioGroup
        value={selectedTimeFilter}
        onChange={(e) => onTimeFilterChange(e.target.value)}
      >
        {TIME_FILTER_OPTIONS.map(option => (
          <FormControlLabel
            key={option.value}
            value={option.value}
            control={<Radio size="small" />}
            label={
              <Typography variant="body2">
                {option.label}
              </Typography>
            }
          />
        ))}
      </RadioGroup>
    </Box>
  );
};

export default TimeFilters;