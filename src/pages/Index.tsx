import { Menu } from "lucide-react";
import AQICard from "@/components/AQICard";
import AQITrendChart from "@/components/AQITrendChart";
import PollutantCard from "@/components/PollutantCard";
import HealthWarnings from "@/components/HealthWarnings";
import ThemeToggle from "@/components/ThemeToggle";

const trendData = [
  { day: "Mon", aqi: 245 },
  { day: "Tue", aqi: 280 },
  { day: "Wed", aqi: 195 },
  { day: "Thu", aqi: 310 },
  { day: "Fri", aqi: 275 },
  { day: "Sat", aqi: 340 },
  { day: "Sun", aqi: 305 },
];

const pollutants = [
  { name: "PM2.5", value: 147, unit: "µg/m³", color: "#f97316" },
  { name: "PM10", value: 445, unit: "µg/m³", color: "#ef4444" },
  { name: "NO2", value: 88.1, unit: "µg/m³", color: "#22c55e" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-lg font-semibold text-foreground">AQI</h1>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
              <Menu className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left Column - AQI Card */}
          <div className="md:row-span-2">
            <AQICard
              aqi={305}
              status="Apocalyptic"
              temperature={23}
              windSpeed={3.6}
              humidity={21}
            />
          </div>

          {/* Right Column - Trend Chart */}
          <div>
            <AQITrendChart data={trendData} />
          </div>

          {/* Health Warnings */}
          <div>
            <HealthWarnings />
          </div>
        </div>

        {/* Pollutant Readings */}
        <div className="mt-4 bg-card rounded-2xl p-4 shadow-sm border border-border">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Pollutant Levels</h3>
          <div className="divide-y divide-border">
            {pollutants.map((pollutant) => (
              <PollutantCard
                key={pollutant.name}
                name={pollutant.name}
                value={pollutant.value}
                unit={pollutant.unit}
                color={pollutant.color}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
