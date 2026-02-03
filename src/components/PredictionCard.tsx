import { TrendingUp, TrendingDown, Minus, Calendar } from "lucide-react";

interface PredictionCardProps {
  forecast: Array<{ day: string; aqi: number }>;
  currentAqi: number;
}

const getAQIStatus = (aqi: number): { label: string; color: string } => {
  if (aqi <= 50) return { label: "Good", color: "text-green-500" };
  if (aqi <= 100) return { label: "Moderate", color: "text-yellow-500" };
  if (aqi <= 150) return { label: "Unhealthy for Sensitive", color: "text-orange-500" };
  if (aqi <= 200) return { label: "Unhealthy", color: "text-red-500" };
  if (aqi <= 300) return { label: "Very Unhealthy", color: "text-purple-500" };
  return { label: "Hazardous", color: "text-rose-600" };
};

const PredictionCard = ({ forecast, currentAqi }: PredictionCardProps) => {
  if (!forecast || forecast.length === 0) {
    return null;
  }

  // Get tomorrow's prediction (second item in forecast)
  const tomorrow = forecast.length > 1 ? forecast[1] : forecast[0];
  const weekAvg = Math.round(forecast.reduce((sum, f) => sum + f.aqi, 0) / forecast.length);
  
  // Calculate trend
  const firstHalf = forecast.slice(0, Math.ceil(forecast.length / 2));
  const secondHalf = forecast.slice(Math.ceil(forecast.length / 2));
  const firstAvg = firstHalf.reduce((sum, f) => sum + f.aqi, 0) / firstHalf.length;
  const secondAvg = secondHalf.reduce((sum, f) => sum + f.aqi, 0) / secondHalf.length;
  const trend = secondAvg - firstAvg;

  const TrendIcon = trend > 10 ? TrendingUp : trend < -10 ? TrendingDown : Minus;
  const trendLabel = trend > 10 ? "Worsening" : trend < -10 ? "Improving" : "Stable";
  const trendColor = trend > 10 ? "text-red-500" : trend < -10 ? "text-green-500" : "text-muted-foreground";

  const tomorrowStatus = getAQIStatus(tomorrow.aqi);
  const weekStatus = getAQIStatus(weekAvg);

  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border h-full">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-medium text-muted-foreground">AQI Prediction</h3>
      </div>

      <div className="space-y-4">
        {/* Tomorrow's Prediction */}
        <div className="bg-muted/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1">Tomorrow</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{tomorrow.aqi}</span>
            <span className={`text-sm font-medium ${tomorrowStatus.color}`}>
              {tomorrowStatus.label}
            </span>
          </div>
        </div>

        {/* Weekly Average */}
        <div className="bg-muted/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1">7-Day Average</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{weekAvg}</span>
            <span className={`text-sm font-medium ${weekStatus.color}`}>
              {weekStatus.label}
            </span>
          </div>
        </div>

        {/* Trend Indicator */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground">Weekly Trend</span>
          <div className={`flex items-center gap-1 ${trendColor}`}>
            <TrendIcon className="h-4 w-4" />
            <span className="text-sm font-medium">{trendLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionCard;
