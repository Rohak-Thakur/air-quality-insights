// AQICN API Service - uses demo token for public access
// Users can get their own token at https://aqicn.org/data-platform/token/

const AQICN_TOKEN = "demo"; // Demo token has limited requests

interface AQIResponse {
  status: string;
  data: {
    aqi: number;
    idx: number;
    attributions: Array<{ url: string; name: string }>;
    city: {
      geo: [number, number];
      name: string;
    };
    dominentpol: string;
    iaqi: {
      pm25?: { v: number };
      pm10?: { v: number };
      no2?: { v: number };
      o3?: { v: number };
      co?: { v: number };
      so2?: { v: number };
      t?: { v: number };
      w?: { v: number };
      h?: { v: number };
    };
    time: {
      s: string;
      tz: string;
    };
    forecast?: {
      daily: {
        pm25?: Array<{ avg: number; day: string; max: number; min: number }>;
        pm10?: Array<{ avg: number; day: string; max: number; min: number }>;
        o3?: Array<{ avg: number; day: string; max: number; min: number }>;
      };
    };
  };
}

export interface AQIData {
  aqi: number;
  city: string;
  status: string;
  temperature: number;
  windSpeed: number;
  humidity: number;
  pollutants: {
    pm25: number;
    pm10: number;
    no2: number;
  };
  forecast: Array<{ day: string; aqi: number }>;
  lastUpdated: string;
}

const getAQIStatus = (aqi: number): string => {
  if (aqi <= 50) return "Good";
  if (aqi <= 100) return "Moderate";
  if (aqi <= 150) return "Unhealthy for Sensitive";
  if (aqi <= 200) return "Unhealthy";
  if (aqi <= 300) return "Very Unhealthy";
  return "Hazardous";
};

const formatDayName = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

export const fetchAQIData = async (city: string = "delhi"): Promise<AQIData> => {
  try {
    const response = await fetch(
      `https://api.waqi.info/feed/${city}/?token=${AQICN_TOKEN}`
    );
    
    if (!response.ok) {
      throw new Error("Failed to fetch AQI data");
    }
    
    const result: AQIResponse = await response.json();
    
    if (result.status !== "ok") {
      throw new Error("Invalid API response");
    }
    
    const { data } = result;
    
    // Extract forecast data for the chart
    const forecastData: Array<{ day: string; aqi: number }> = [];
    if (data.forecast?.daily?.pm25) {
      data.forecast.daily.pm25.slice(0, 7).forEach((item) => {
        forecastData.push({
          day: formatDayName(item.day),
          aqi: item.avg,
        });
      });
    }
    
    return {
      aqi: data.aqi,
      city: data.city.name,
      status: getAQIStatus(data.aqi),
      temperature: data.iaqi.t?.v ?? 23,
      windSpeed: data.iaqi.w?.v ?? 3.6,
      humidity: data.iaqi.h?.v ?? 21,
      pollutants: {
        pm25: data.iaqi.pm25?.v ?? 0,
        pm10: data.iaqi.pm10?.v ?? 0,
        no2: data.iaqi.no2?.v ?? 0,
      },
      forecast: forecastData.length > 0 ? forecastData : generateMockForecast(data.aqi),
      lastUpdated: data.time.s,
    };
  } catch (error) {
    console.error("Error fetching AQI data:", error);
    throw error;
  }
};

// Fallback mock forecast if API doesn't provide forecast data
const generateMockForecast = (currentAqi: number): Array<{ day: string; aqi: number }> => {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const today = new Date().getDay();
  
  return days.map((_, index) => {
    const dayIndex = (today + index) % 7;
    const variation = Math.floor(Math.random() * 60) - 30;
    const aqi = Math.max(10, Math.min(500, currentAqi + variation));
    return {
      day: days[dayIndex],
      aqi,
    };
  });
};
