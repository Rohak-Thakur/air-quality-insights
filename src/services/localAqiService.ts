const API_BASE_URL = 'http://127.0.0.1:8000';

export interface LocalAQIData {
  aqi: number;
  city: string;
  status: string;
  temperature: number;
  windSpeed: number;
  humidity: number;
 pollutants: {
    pm25: number;
    pm10: number;
    co: number;
    so2: number;
    nh3: number;
    voc: number;
    benzene: number;
    lpg: number;
    smoke: number;
    methane: number;
  };
  forecast: Array<{ day: string; aqi: number }>;
  lastUpdated: string;
  reasoning?: string; // ⭐ NEW - reasoning from your backend!
 predictions?: {
    summary: string;
    next_24h: Array<any>;
    high_pollution_events: Array<any>;
    statistics: {
      average_predicted_aqi: number;
      max_predicted_aqi: number;
      trend: string;
    };
  };
}

export const fetchLocalAQIData = async (): Promise<LocalAQIData> => {
  try {
    // Fetch current AQI from your FastAPI backend
    const currentResponse = await fetch(`${API_BASE_URL}/api/current`);
    if (!currentResponse.ok) {
      throw new Error('Failed to fetch current AQI data from local backend');
    }
    const currentData = await currentResponse.json();

    // Fetch weekly trend for forecast
    const trendResponse = await fetch(`${API_BASE_URL}/api/weekly-trend`);
    if (!trendResponse.ok) {
      throw new Error('Failed to fetch weekly trend from local backend');
    }
    const trendData = await trendResponse.json();

    // Transform to match your UI's expected format
    return {
      aqi: currentData.aqi,
      city: currentData.location,
      status: currentData.category,
      temperature: Math.round(currentData.sensor_values.temperature * 10) / 10, // 1 decimal
windSpeed: 3.6,
humidity: Math.round(currentData.sensor_values.humidity * 10) / 10, // 1 decimal
      pollutants: {
  pm25: Math.round(currentData.sensor_values.pm25),
  pm10: Math.round(currentData.sensor_values.pm10),
  co: Math.round(currentData.sensor_values.co * 10) / 10, // 1 decimal
  so2: Math.round(currentData.sensor_values.so2 * 10) / 10,
  nh3: Math.round(currentData.sensor_values.nh3 * 10) / 10,
  voc: Math.round(currentData.sensor_values.voc * 100) / 100, // 2 decimals
  benzene: Math.round(currentData.sensor_values.benzene * 10) / 10,
  lpg: Math.round(currentData.sensor_values.lpg * 10) / 10,
  smoke: Math.round(currentData.sensor_values.smoke * 10) / 10,
  methane: Math.round(currentData.sensor_values.methane * 10) / 10,
},
      forecast: trendData.data.map((day: any) => ({
        day: day.day_short,
        aqi: Math.round(day.avg_aqi),
      })),
      lastUpdated: currentData.timestamp,
      reasoning: currentData.reasoning.short_summary, // ⭐ NEW!
      predictions: currentData.predictions, // ⭐ NEW!
    };
  } catch (error) {
    console.error('Error fetching local AQI data:', error);
    throw error;
  }
};