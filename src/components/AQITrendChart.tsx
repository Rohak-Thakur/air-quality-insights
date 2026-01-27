import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from "recharts";

interface TrendData {
  day: string;
  aqi: number;
}

interface AQITrendChartProps {
  data: TrendData[];
}

const getBarColor = (aqi: number) => {
  if (aqi <= 50) return "#22c55e";
  if (aqi <= 100) return "#eab308";
  if (aqi <= 150) return "#f97316";
  if (aqi <= 200) return "#ef4444";
  if (aqi <= 300) return "#9333ea";
  return "#be123c";
};

const AQITrendChart = ({ data }: AQITrendChartProps) => {
  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border h-full">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-medium text-muted-foreground">Weekly AQI Trend</h3>
        <div className="flex gap-1 text-xs text-muted-foreground">
          <span className="px-2 py-0.5 rounded bg-green-100 text-green-700">0-50</span>
          <span className="px-2 py-0.5 rounded bg-yellow-100 text-yellow-700">51-100</span>
          <span className="px-2 py-0.5 rounded bg-orange-100 text-orange-700">101-150</span>
          <span className="px-2 py-0.5 rounded bg-red-100 text-red-700">151+</span>
        </div>
      </div>
      
      <div className="h-[180px]">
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
    </div>
  );
};

export default AQITrendChart;
