import { Cloud, Wind, Droplets } from "lucide-react";

interface AQICardProps {
  aqi: number;
  status: string;
  temperature: number;
  windSpeed: number;
  humidity: number;
  city?: string;
  reasoning?: string;
}

const getAQIColor = (aqi: number) => {
  if (aqi <= 50) return "from-green-500 to-green-600";
  if (aqi <= 100) return "from-yellow-500 to-yellow-600";
  if (aqi <= 150) return "from-orange-500 to-orange-600";
  if (aqi <= 200) return "from-red-500 to-red-600";
  if (aqi <= 300) return "from-purple-600 to-purple-700";
  return "from-rose-800 to-rose-900";
};

const AQICard = ({ aqi, status, temperature, windSpeed, humidity, city = "New Delhi", reasoning }: AQICardProps) => {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${getAQIColor(aqi)} p-6 text-white h-full min-h-[400px] flex flex-col justify-between`}>
      {/* Background overlay effect */}
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/40 to-transparent" />
      
      <div className="relative z-10">
        <p className="text-sm font-medium opacity-80">📍 {city}</p>
      </div>
      
      <div className="relative z-10 text-center py-4">
        <p className="text-7xl font-bold tracking-tight">{aqi}</p>
        <p className="text-lg font-medium mt-1">AQI</p>
        <p className="text-xl font-semibold mt-2 text-yellow-200">{status}</p>
        
        {/* ⭐ ADD THIS - Reasoning Text */}
        {reasoning && (
          <div className="mt-4 mx-auto max-w-md">
            <div className="p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
              <p className="text-sm text-white/95 leading-relaxed">
                💡 {reasoning}
              </p>
            </div>
          </div>
        )}
      </div>
      
      <div className="relative z-10 flex justify-between text-sm">
        <div className="flex items-center gap-1">
          <Cloud className="h-4 w-4" />
          <span>{temperature}°C</span>
        </div>
        <div className="flex items-center gap-1">
          <Wind className="h-4 w-4" />
          <span>{windSpeed} km/h</span>
        </div>
        <div className="flex items-center gap-1">
          <Droplets className="h-4 w-4" />
          <span>{humidity}%</span>
        </div>
      </div>
    </div>
  );
};

export default AQICard;
