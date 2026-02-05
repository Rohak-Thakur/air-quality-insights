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
}

const getAQIStatus = (aqi: number): { label: string; color: string } => {
  if (aqi <= 50) return { label: "Good", color: "text-green-500" };
  if (aqi <= 100) return { label: "Moderate", color: "text-yellow-500" };
  if (aqi <= 150) return { label: "Unhealthy for Sensitive", color: "text-orange-500" };
  if (aqi <= 200) return { label: "Unhealthy", color: "text-red-500" };
  if (aqi <= 300) return { label: "Very Unhealthy", color: "text-purple-500" };
  return { label: "Hazardous", color: "text-rose-600" };
};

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

  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border h-full">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="h-4 w-4 text-primary" />
        <h3 className="text-sm font-medium text-muted-foreground">AQI Prediction</h3>
      </div>

      <div className="space-y-4">
        {/* Next Hour Prediction */}
        <div className="bg-muted/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1">Next Hour</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{nextHour.predicted_aqi}</span>
            <span className={`text-sm font-medium ${nextHourStatus.color}`}>
              {nextHourStatus.label}
            </span>
          </div>
        </div>

        {/* 24-Hour Average */}
        <div className="bg-muted/50 rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-1">24-Hour Average</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-foreground">{avgAqi}</span>
            <span className={`text-sm font-medium ${avgStatus.color}`}>
              {avgStatus.label}
            </span>
          </div>
        </div>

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
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionCard;