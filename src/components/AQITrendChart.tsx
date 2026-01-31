import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from "recharts";
import { Calendar, Maximize2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

interface TrendData {
  day: string;
  aqi: number;
}

interface AQITrendChartProps {
  data: TrendData[];
  startDate?: string;
  endDate?: string;
}

const getBarColor = (aqi: number) => {
  if (aqi <= 50) return "#22c55e";
  if (aqi <= 100) return "#eab308";
  if (aqi <= 150) return "#f97316";
  if (aqi <= 200) return "#ef4444";
  if (aqi <= 300) return "#9333ea";
  return "#be123c";
};

const ChartContent = ({ data, height = 180 }: { data: TrendData[]; height?: number }) => (
  <div style={{ height }}>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 5, right: 5, bottom: 5, left: -20 }}>
        <XAxis 
          dataKey="day" 
          axisLine={false} 
          tickLine={false}
          tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
        />
        <YAxis 
          axisLine={false} 
          tickLine={false}
          tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }}
          domain={[0, 500]}
        />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'hsl(var(--card))', 
            border: '1px solid hsl(var(--border))',
            borderRadius: '8px',
            fontSize: '12px'
          }}
          formatter={(value: number) => [`AQI: ${value}`, '']}
        />
        <Bar dataKey="aqi" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={getBarColor(entry.aqi)} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const Legend = () => (
  <div className="flex gap-1 text-xs text-muted-foreground flex-wrap">
    <span className="px-2 py-0.5 rounded bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">0-50</span>
    <span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">51-100</span>
    <span className="px-2 py-0.5 rounded bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400">101-150</span>
    <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">151+</span>
  </div>
);

const AQITrendChart = ({ data, startDate = "Jan 20, 2025", endDate = "Jan 26, 2025" }: AQITrendChartProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <>
      <div 
        className="bg-card rounded-2xl p-4 shadow-sm border border-border h-full cursor-pointer hover:border-primary/50 transition-colors group"
        onClick={() => setIsExpanded(true)}
      >
        <div className="flex flex-col gap-2 mb-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-medium text-muted-foreground">Weekly AQI Trend</h3>
            <div className="flex items-center gap-2">
              <Legend />
              <Maximize2 className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{startDate} — {endDate}</span>
          </div>
        </div>
        
        <ChartContent data={data} height={180} />
      </div>

      <Dialog open={isExpanded} onOpenChange={setIsExpanded}>
        <DialogContent className="max-w-4xl w-[90vw]">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>Weekly AQI Trend</span>
              <Legend />
            </DialogTitle>
          </DialogHeader>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground mb-4">
            <Calendar className="h-4 w-4" />
            <span>{startDate} — {endDate}</span>
          </div>
          <ChartContent data={data} height={400} />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default AQITrendChart;
