import { useState } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Checkbox,
  Typography,
  Select,
  MenuItem,
  Grid,
  CircularProgress,
} from '@mui/material';

const ConditionSelector = ({
  date,
  onDateChange,
  conditions,
  onConditionChange,
  onSubmit,
  loading,
}) => {
  const months = [
    { value: 1, label: 'January' },
    { value: 2, label: 'February' },
    { value: 3, label: 'March' },
    { value: 4, label: 'April' },
    { value: 5, label: 'May' },
    { value: 6, label: 'June' },
    { value: 7, label: 'July' },
    { value: 8, label: 'August' },
    { value: 9, label: 'September' },
    { value: 10, label: 'October' },
    { value: 11, label: 'November' },
    { value: 12, label: 'December' },
  ];

  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleMonthChange = (e) => {
    onDateChange({ ...date, month: e.target.value });
  };

  const handleDayChange = (e) => {
    onDateChange({ ...date, day: e.target.value });
  };

  const handleConditionChange = (e) => {
    const { name, checked } = e.target;
    onConditionChange({ ...conditions, [name]: checked });
  };

  return (
    <Box>
      <Typography variant="h6" gutterBottom>
        Select Date and Conditions
      </Typography>
      
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <FormControl fullWidth>
            <Typography>Month</Typography>
            <Select value={date.month} onChange={handleMonthChange}>
              {months.map((month) => (
                <MenuItem key={month.value} value={month.value}>
                  {month.label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        
        <Grid item xs={6}>
          <FormControl fullWidth>
            <Typography>Day</Typography>
            <Select value={date.day} onChange={handleDayChange}>
              {days.map((day) => (
                <MenuItem key={day} value={day}>
                  {day}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
      </Grid>
      
      <Box mt={2}>
        <Typography variant="h6" gutterBottom>
          Conditions
        </Typography>
        
        <FormControl component="fieldset">
          <FormControlLabel
            control={
              <Checkbox
                checked={conditions.veryHot}
                onChange={handleConditionChange}
                name="veryHot"
              />
            }
            label="Very Hot (>35°C / 95°F)"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={conditions.veryCold}
                onChange={handleConditionChange}
                name="veryCold"
              />
            }
            label="Very Cold (<0°C / 32°F)"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={conditions.veryWet}
                onChange={handleConditionChange}
                name="veryWet"
              />
            }
            label="Very Wet (>50mm/day)"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={conditions.veryWindy}
                onChange={handleConditionChange}
                name="veryWindy"
              />
            }
            label="Very Windy (>25 mph)"
          />
          
          <FormControlLabel
            control={
              <Checkbox
                checked={conditions.veryUncomfortable}
                onChange={handleConditionChange}
                name="veryUncomfortable"
              />
            }
            label="Very Uncomfortable (Heat index >35°C)"
          />
        </FormControl>
      </Box>
      
      <Box mt={3}>
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={onSubmit}
          disabled={loading}
          startIcon={loading ? <CircularProgress size={20} color="inherit" /> : null}
        >
          {loading ? 'Loading...' : 'Get Weather Probability'}
        </Button>
      </Box>
    </Box>
  );
};

export default ConditionSelector;