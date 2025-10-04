import { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tabs,
  Tab,
} from '@mui/material';
import {
  WbSunny as HotIcon,
  AcUnit as ColdIcon,
  WaterDrop as WetIcon,
  Air as WindyIcon,
  Thermostat as UncomfortableIcon,
  Download as DownloadIcon,
} from '@mui/icons-material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement,
} from 'chart.js';
import { Bar, Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  BarElement
);

const ResultsDashboard = ({ results }) => {
  const [activeTab, setActiveTab] = useState(0);

  const conditionIcons = {
    VeryHot: <HotIcon color="error" fontSize="large" />,
    VeryCold: <ColdIcon color="primary" fontSize="large" />,
    VeryWet: <WetIcon color="info" fontSize="large" />,
    VeryWindy: <WindyIcon color="secondary" fontSize="large" />,
    VeryUncomfortable: <UncomfortableIcon color="warning" fontSize="large" />,
  };

  const conditionLabels = {
    VeryHot: 'Very Hot',
    VeryCold: 'Very Cold',
    VeryWet: 'Very Wet',
    VeryWindy: 'Very Windy',
    VeryUncomfortable: 'Very Uncomfortable',
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  const handleDownload = (format) => {
    // Create the data to download
    const data = {
      location: {
        latitude: results.RawData.T2M[0], // Placeholder
        longitude: results.RawData.T2M[0], // Placeholder
      },
      date: {
        month: results.RawData.T2M[0], // Placeholder
        day: results.RawData.T2M[0], // Placeholder
      },
      conditions: Object.keys(results.Probabilities),
      probabilities: results.Probabilities,
      rawData: results.RawData,
      trendIndicators: results.TrendIndicators,
    };

    let content;
    let filename;
    let mimeType;

    if (format === 'json') {
      content = JSON.stringify(data, null, 2);
      filename = 'weather-probability.json';
      mimeType = 'application/json';
    } else if (format === 'csv') {
      // For CSV, we'll create a table of the raw data
      let csvContent = 'Year,T2M,PRECTOT,W10M,RH2M\n';
      // We don't have the year, so we'll use index as year
      const count = results.RawData.T2M.length;
      for (let i = 0; i < count; i++) {
        csvContent += `${2001 + i},${results.RawData.T2M[i]},${results.RawData.PRECTOT[i]},${results.RawData.W10M[i]},${results.RawData.RH2M[i]}\n`;
      }
      content = csvContent;
      filename = 'weather-probability.csv';
      mimeType = 'text/csv';
    }

    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  // Prepare data for charts
  const years = Array.from({ length: results.RawData.T2M.length }, (_, i) => 2001 + i);

  const temperatureData = {
    labels: years,
    datasets: [
      {
        label: 'Temperature (°C)',
        data: results.RawData.T2M,
        borderColor: 'rgb(255, 99, 132)',
        backgroundColor: 'rgba(255, 99, 132, 0.5)',
      },
    ],
  };

  const precipitationData = {
    labels: years,
    datasets: [
      {
        label: 'Precipitation (mm/day)',
        data: results.RawData.PRECTOT,
        backgroundColor: 'rgba(54, 162, 235, 0.5)',
      },
    ],
  };

  const windData = {
    labels: years,
    datasets: [
      {
        label: 'Wind Speed (m/s)',
        data: results.RawData.W10M,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
      },
    ],
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Weather Probability Results
      </Typography>
      
      <Paper elevation={3} sx={{ mb: 3 }}>
        <Tabs
          value={activeTab}
          onChange={handleTabChange}
          indicatorColor="primary"
          textColor="primary"
          centered
        >
          <Tab label="Summary" />
          <Tab label="Charts" />
          <Tab label="Raw Data" />
        </Tabs>
      </Paper>

      {activeTab === 0 && (
        <Box>
          <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              {results.Summary}
            </Typography>
            
            {results.TrendIndicators.ContainsKey("TemperatureTrend") && (
              <Typography variant="body1" sx={{ mt: 2 }}>
                <strong>Trend Indicator:</strong> Temperature has been changing by {results.TrendIndicators["TemperatureTrend"].toFixed(2)}°C per decade.
              </Typography>
            )}
          </Paper>
          
          <Grid container spacing={3}>
            {Object.entries(results.Probabilities).map(([condition, probability]) => (
              <Grid item xs={12} sm={6} md={4} key={condition}>
                <Card elevation={3}>
                  <CardContent sx={{ display: 'flex', alignItems: 'center' }}>
                    {conditionIcons[condition]}
                    <Box ml={2}>
                      <Typography variant="h6">
                        {conditionLabels[condition]}
                      </Typography>
                      <Typography variant="h4">
                        {(probability * 100).toFixed(0)}%
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
          
          <Box mt={3} display="flex" justifyContent="flex-end">
            <Button 
              variant="contained" 
              startIcon={<DownloadIcon />}
              onClick={() => handleDownload('json')}
              sx={{ mr: 2 }}
            >
              Download JSON
            </Button>
            <Button 
              variant="contained" 
              startIcon={<DownloadIcon />}
              onClick={() => handleDownload('csv')}
            >
              Download CSV
            </Button>
          </Box>
        </Box>
      )}
      
      {activeTab === 1 && (
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Temperature over Years
              </Typography>
              <Line data={temperatureData} options={{ maintainAspectRatio: false }} height={300} />
            </Paper>
          </Grid>
          
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Precipitation over Years
              </Typography>
              <Bar data={precipitationData} options={{ maintainAspectRatio: false }} height={300} />
            </Paper>
          </Grid>
          
          <Grid item xs={12}>
            <Paper elevation={3} sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Wind Speed over Years
              </Typography>
              <Line data={windData} options={{ maintainAspectRatio: false }} height={300} />
            </Paper>
          </Grid>
        </Grid>
      )}
      
      {activeTab === 2 && (
        <Paper elevation={3} sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Raw Weather Data
          </Typography>
          
          <TableContainer component={Paper} elevation={1}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Year</TableCell>
                  <TableCell>Temperature (°C)</TableCell>
                  <TableCell>Precipitation (mm/day)</TableCell>
                  <TableCell>Wind Speed (m/s)</TableCell>
                  <TableCell>Relative Humidity (%)</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {years.map((year, index) => (
                  <TableRow key={year}>
                    <TableCell>{year}</TableCell>
                    <TableCell>{results.RawData.T2M[index]?.toFixed(2)}</TableCell>
                    <TableCell>{results.RawData.PRECTOT[index]?.toFixed(2)}</TableCell>
                    <TableCell>{results.RawData.W10M[index]?.toFixed(2)}</TableCell>
                    <TableCell>{results.RawData.RH2M[index]?.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      )}
    </Box>
  );
};

export default ResultsDashboard;