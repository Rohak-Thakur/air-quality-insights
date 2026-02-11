import { Calendar } from "lucide-react";

interface AQITrendChartProps {
  data: Array<{
    hour: string;
    avg_aqi: number;
    category: string;
    color: string;
  }>;
  startTime?: string;
  endTime?: string;
}

const getBarColor = (aqi: number) => {
  if (aqi <= 50) return "#22c55e";
  if (aqi <= 100) return "#eab308";
  if (aqi <= 150) return "#f97316";
  if (aqi <= 200) return "#ef4444";
  if (aqi <= 300) return "#a855f7";
  return "#7f1d1d";
};

const AQITrendChart = ({ data, startTime, endTime }: AQITrendChartProps) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-card rounded-2xl p-6 shadow-sm border border-border h-full">
        <div className="flex items-center gap-2 mb-2">
          <Calendar className="h-4 w-4 text-primary" />
          <h3 className="text-lg font-semibold">24-Hour AQI Trend</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">Past 24 Hours</p>
        <div className="h-[240px] flex items-center justify-center text-muted-foreground">
          No hourly data available
        </div>
      </div>
    );
  }

  const CHART_HEIGHT = 200; // Fixed height in pixels

  return (
    <div className="bg-card rounded-2xl p-6 shadow-sm border border-border h-full">
      <div className="flex items-center gap-2 mb-2">
        <Calendar className="h-4 w-4 text-primary" />
        <h3 className="text-lg font-semibold">24-Hour AQI Trend</h3>
      </div>
      
      <p className="text-sm text-muted-foreground mb-4">
        Past 24 Hours
      </p>

      <div 
        className="flex items-end gap-px border-b border-border mb-2" 
        style={{ height: `${CHART_HEIGHT}px` }}
      >
        {data.map((item, index) => {
          // Calculate height in pixels
          const heightPercent = (item.avg_aqi / 150) * 100;
          const heightPx = Math.max((CHART_HEIGHT * heightPercent) / 100, 20); // Min 20px
          const barColor = getBarColor(item.avg_aqi);
          
          return (
            <div 
              key={index} 
              className="flex-1 flex items-end group cursor-pointer"
              title={`${item.hour}: ${item.avg_aqi} AQI (${item.category})`}
            >
              <div
                className="w-full rounded-t transition-all hover:opacity-80"
                style={{
                  height: `${heightPx}px`,
                  backgroundColor: barColor,
                }}
              />
            </div>
          );
        })}
      </div>

      <div className="flex justify-between text-[10px] text-muted-foreground px-1">
        {data.map((item, index) => {
          if (index % 3 !== 0) return <span key={index} className="flex-1" />;
          return (
            <span key={index} className="flex-1 text-center">
              {item.hour}
            </span>
          );
        })}
      </div>

      <div className="flex flex-wrap gap-3 mt-4 text-[10px]">
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-green-500" />
          <span className="text-muted-foreground">0-50</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-yellow-500" />
          <span className="text-muted-foreground">51-100</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-orange-500" />
          <span className="text-muted-foreground">101-150</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-3 h-3 rounded bg-red-500" />
          <span className="text-muted-foreground">151+</span>
        </div>
      </div>
    </div>
  );
};

export default AQITrendChart;