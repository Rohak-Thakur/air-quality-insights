import { Menu, RefreshCw } from "lucide-react";
import { format, subDays } from "date-fns";
import AQICard from "@/components/AQICard";
import AQITrendChart from "@/components/AQITrendChart";
import PollutantCard from "@/components/PollutantCard";
import HealthWarnings from "@/components/HealthWarnings";
import PredictionCard from "@/components/PredictionCard";
import ThemeToggle from "@/components/ThemeToggle";
import { useAQIData } from "@/hooks/useAQIData";
import { Skeleton } from "@/components/ui/skeleton";
import { useGeolocation } from "@/hooks/useGeolocation";
import PredictionCard from "@/components/PredictionCard";


const Index = () => {
  
  const { data: aqiData, isLoading, error, refetch, isFetching } = useAQIData();
  const location = useGeolocation(); 

  const today = new Date();
  const startDate = format(subDays(today, 6), "MMM dd, yyyy");
  const endDate = format(today, "MMM dd, yyyy");

  const pollutants = aqiData ? [
  { name: "PM2.5", value: aqiData.pollutants.pm25, unit: "µg/m³", color: "#f97316" },
  { name: "PM10", value: aqiData.pollutants.pm10, unit: "µg/m³", color: "#ef4444" },
  { name: "CO", value: aqiData.pollutants.co, unit: "ppm", color: "#ffa502" },
  { name: "SO₂", value: aqiData.pollutants.so2, unit: "ppm", color: "#ff6348" },
  { name: "NH₃", value: aqiData.pollutants.nh3, unit: "ppm", color: "#ff7979" },
  { name: "VOC", value: aqiData.pollutants.voc, unit: "ppm", color: "#f59e0b" },
  { name: "Benzene", value: aqiData.pollutants.benzene, unit: "ppm", color: "#ff4757" },
  { name: "LPG", value: aqiData.pollutants.lpg, unit: "ppm", color: "#747d8c" },
  { name: "Smoke", value: aqiData.pollutants.smoke, unit: "ppm", color: "#95a5a6" },
  { name: "Methane", value: aqiData.pollutants.methane, unit: "ppm", color: "#57606f" },
] : [];
  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-lg font-semibold text-foreground">AQI</h1>
          <div className="flex items-center gap-2">
            <button 
              onClick={() => refetch()} 
              disabled={isFetching}
              className="p-2 hover:bg-muted rounded-lg transition-colors disabled:opacity-50"
              title="Refresh data"
            >
              <RefreshCw className={`h-5 w-5 text-muted-foreground ${isFetching ? 'animate-spin' : ''}`} />
            </button>
            <ThemeToggle />
            <button 
           
            className="p-2 hover:bg-muted rounded-lg transition-colors">
              <Menu className="h-5 w-5 text-muted-foreground" />
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-4 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm">
            Failed to load AQI data. Using demo values.
          </div>
        )}

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Left Column - AQI Card */}
          <div className="md:row-span-2">
            {isLoading ? (
              <Skeleton className="h-[280px] rounded-2xl" />
            ) : (
              <AQICard
                aqi={aqiData?.aqi ?? 305}
                status={aqiData?.status ?? "Hazardous"}
                temperature={aqiData?.temperature ?? 23}
                windSpeed={aqiData?.windSpeed ?? 3.6}
                humidity={aqiData?.humidity ?? 21}
                city={location.loading ? "Loading..." : location.city}
                reasoning={aqiData.reasoning}

              />
            )}
          </div>

          {/* Right Column - Trend Chart */}
          <div>
            {isLoading ? (
              <Skeleton className="h-[260px] rounded-2xl" />
            ) : (
              <AQITrendChart 
                data={aqiData?.forecast ?? []} 
                startDate={startDate}
                endDate={endDate}
              />
            )}
          </div>

          {/* Health Warnings */}
          <div>
            <HealthWarnings />
          </div>
          <div>
    {isLoading ? (
      <Skeleton className="h-[260px] rounded-2xl" />
    ) : (
      <PredictionCard predictions={aqiData?.predictions} />
    )}
  </div>
        </div>

        {/* Prediction Card */}
        <div className="mt-4">
          {isLoading ? (
            <Skeleton className="h-[200px] rounded-2xl" />
          ) : (
            <PredictionCard 
              forecast={aqiData?.forecast ?? []} 
              currentAqi={aqiData?.aqi ?? 0}
            />
          )}
        </div>

        {/* Pollutant Readings */}
        <div className="mt-4 bg-card rounded-2xl p-4 shadow-sm border border-border">
          <h3 className="text-sm font-medium text-muted-foreground mb-2">Pollutant Levels</h3>
          {isLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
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
          )}
        </div>

        {/* Last Updated */}
        {aqiData?.lastUpdated && (
          <p className="text-xs text-muted-foreground text-center mt-4">
            Last updated: {aqiData.lastUpdated}
          </p>
        )}
      </div>
    </div>
  );
};

export default Index;
