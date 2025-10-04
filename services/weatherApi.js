import axios from 'axios';

const API_URL = '/api/weather-probability';

export const getWeatherProbability = async (requestData) => {
  try {
    const response = await axios.post(API_URL, requestData);
    return response.data;
  } catch (error) {
    console.error('Error in getWeatherProbability:', error);
    throw error;
  }
};