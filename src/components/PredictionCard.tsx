<<<<<<< HEAD
import { TrendingUp, TrendingDown, Minus, Calendar, AlertTriangle } from "lucide-react";

interface PredictionCardProps {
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
=======
import { TrendingUp, TrendingDown, Minus, Calendar } from "lucide-react";

interface PredictionCardProps {
  forecast: Array<{ day: string; aqi: number }>;
  currentAqi: number;
>>>>>>> 193af32c7cdc92f0e0776828dcc99377c4849feb
}

const getAQIStatus = (aqi: number): { label: string; color: string } => {
  if (aqi <= 50) return { label: "Good", color: "text-green-500" };
  if (aqi <= 100) return { label: "Moderate", color: "text-yellow-500" };
  if (aqi <= 150) return { label: "Unhealthy for Sensitive", color: "text-orange-500" };
  if (aqi <= 200) return { label: "Unhealthy", color: "text-red-500" };
  if (aqi <= 300) return { label: "Very Unhealthy", color: "text-purple-500" };
  return { label: "Hazardous", color: "text-rose-600" };
};

<<<<<<< HEAD
const PredictionCard = ({ predictions }: PredictionCardProps) => {
  if (!predictions || !predictions.next_24h || predictions.next_24h.length === 0) {
    return (
      <div className="bg-card rounded-2xl p-4 shadow-sm border border-border h-full">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="h-4 w-4 text-primary" />
          <h3 className="text-sm font-medium text-muted-foreground">AQI Prediction</h3>
        </div>
        <p className="text-sm text-muted-foreground text-center py-8">
          No prediction data available
        </p>
      </div>
    );
  }

  const { next_24h, high_pollution_events, statistics } = predictions;

  // Get next hour's prediction
  const nextHour = next_24h[0];
  
  // Get average and max from statistics
  const avgAqi = Math.round(statistics.average_predicted_aqi);
  const maxAqi = Math.round(statistics.max_predicted_aqi);
  
  // Trend from backend
  const trend = statistics.trend;
  const TrendIcon = trend === "increasing" ? TrendingUp : trend === "decreasing" ? TrendingDown : Minus;
  const trendLabel = trend === "increasing" ? "Worsening" : trend === "decreasing" ? "Improving" : "Stable";
  const trendColor = trend === "increasing" ? "text-red-500" : trend === "decreasing" ? "text-green-500" : "text-muted-foreground";

  const nextHourStatus = getAQIStatus(nextHour.predicted_aqi);
  const avgStatus = getAQIStatus(avgAqi);
  const hasHighPollutionEvents = high_pollution_events && high_pollution_events.length > 0;
=======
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
>>>>>>> 193af32c7cdc92f0e0776828dcc99377c4849feb

  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border h-full">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-medium text-muted-foreground">AQI Prediction</h3>
      </div>

      <div className="space-y-4">
<<<<<<< HEAD
        {/* Next Hour Prediction */}
        <div className="bg-muted/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1">Next Hour</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{nextHour.predicted_aqi}</span>
            <span className={`text-sm font-medium ${nextHourStatus.color}`}>
              {nextHourStatus.label}
=======
        {/* Tomorrow's Prediction */}
        <div className="bg-muted/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1">Tomorrow</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{tomorrow.aqi}</span>
            <span className={`text-sm font-medium ${tomorrowStatus.color}`}>
              {tomorrowStatus.label}
>>>>>>> 193af32c7cdc92f0e0776828dcc99377c4849feb
            </span>
          </div>
        </div>

<<<<<<< HEAD
        {/* 24-Hour Average */}
        <div className="bg-muted/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1">24-Hour Average</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{avgAqi}</span>
            <span className={`text-sm font-medium ${avgStatus.color}`}>
              {avgStatus.label}
=======
        {/* Weekly Average */}
        <div className="bg-muted/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1">7-Day Average</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{weekAvg}</span>
            <span className={`text-sm font-medium ${weekStatus.color}`}>
              {weekStatus.label}
>>>>>>> 193af32c7cdc92f0e0776828dcc99377c4849feb
            </span>
          </div>
        </div>

<<<<<<< HEAD
        {/* High Pollution Alert */}
        {hasHighPollutionEvents && (
          <div className="bg-destructive/10 border border-destructive/20 rounded-xl p-3">
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <p className="text-xs font-medium text-destructive">High Pollution Alert</p>
            </div>
            <p className="text-xs text-muted-foreground">
              {high_pollution_events.length} event(s) expected in next 24h
            </p>
            <p className="text-sm font-semibold text-destructive mt-1">
              Peak: {maxAqi} AQI
            </p>
          </div>
        )}

        {/* Trend Indicator */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground">Trend</span>
          <div className={`flex items-center gap-1 ${trendColor}`}>
            <TrendIcon className="h-4 w-4" />
            <span className="text-sm font-medium capitalize">{trendLabel}</span>
=======
        {/* Trend Indicator */}
        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs text-muted-foreground">Weekly Trend</span>
          <div className={`flex items-center gap-1 ${trendColor}`}>
            <TrendIcon className="h-4 w-4" />
            <span className="text-sm font-medium">{trendLabel}</span>
>>>>>>> 193af32c7cdc92f0e0776828dcc99377c4849feb
          </div>
        </div>
      </div>
    </div>
  );
};

<<<<<<< HEAD
export default PredictionCard;
=======
export default PredictionCard;
>>>>>>> 193af32c7cdc92f0e0776828dcc99377c4849feb
