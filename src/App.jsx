import { useState, useEffect } from 'react';
import { Container, Grid, Paper, Typography, CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import Map from './components/Map';
import ConditionSelector from './components/ConditionSelector';
import ResultsDashboard from './components/ResultsDashboard';
import { getWeatherProbability } from '/services/weatherApi';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  const [position, setPosition] = useState({ lat: 37.7749, lng: -122.4194 }); // Default to San Francisco
  const [date, setDate] = useState({ month: 7, day: 15 }); // Default to July 15
  const [conditions, setConditions] = useState({
    veryHot: false,
    veryCold: false,
    veryWet: false,
    veryWindy: false,
    veryUncomfortable: false,
  });
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleLocationSelect = (lat, lng) => {
    setPosition({ lat, lng });
  };

  const handleDateChange = (newDate) => {
    setDate(newDate);
  };

  const handleConditionChange = (newConditions) => {
    setConditions(newConditions);
  };

  const handleSubmit = async () => {
    setLoading(true);
    setError(null);
    
    // Convert conditions to an array of selected condition names
    const selectedConditions = [];
    if (conditions.veryHot) selectedConditions.push('VeryHot');
    if (conditions.veryCold) selectedConditions.push('VeryCold');
    if (conditions.veryWet) selectedConditions.push('VeryWet');
    if (conditions.veryWindy) selectedConditions.push('VeryWindy');
    if (conditions.veryUncomfortable) selectedConditions.push('VeryUncomfortable');

    try {
      const response = await getWeatherProbability({
        latitude: position.lat,
        longitude: position.lng,
        month: date.month,
        day: date.day,
        conditions: selectedConditions,
      });
      setResults(response);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error('Error fetching weather probability:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h3" component="h1" gutterBottom align="center">
          NASA Weather Probability Dashboard
        </Typography>
        
        <Grid container spacing={3}>
          <Grid item xs={12} md={8}>
            <Paper elevation={3} sx={{ p: 2, height: '500px' }}>
              <Map onLocationSelect={handleLocationSelect} initialPosition={position} />
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={4}>
            <Paper elevation={3} sx={{ p: 2 }}>
              <ConditionSelector
                date={date}
                onDateChange={handleDateChange}
                conditions={conditions}
                onConditionChange={handleConditionChange}
                onSubmit={handleSubmit}
                loading={loading}
              />
            </Paper>
          </Grid>
          
          {error && (
            <Grid item xs={12}>
              <Paper elevation={3} sx={{ p: 2, bgcolor: 'error.light' }}>
                <Typography color="white">{error}</Typography>
              </Paper>
            </Grid>
          )}
          
          {results && (
            <Grid item xs={12}>
              <ResultsDashboard results={results} />
            </Grid>
          )}
        </Grid>
      </Container>
    </ThemeProvider>
  );
}

export default App;