import { AlertTriangle, Home, Car, Bike } from "lucide-react";

const HealthWarnings = () => {
  const warnings = [
    { icon: AlertTriangle, label: "Avoid outdoor", active: true },
    { icon: Home, label: "Stay indoors", active: true },
    { icon: Car, label: "Limit driving", active: false },
    { icon: Bike, label: "No cycling", active: true },
  ];

  return (
    <div className="bg-card rounded-2xl p-4 shadow-sm border border-border">
      <h3 className="text-sm font-medium text-muted-foreground mb-3">Health Advisories</h3>
      <div className="grid grid-cols-4 gap-2">
        {warnings.map((warning, index) => (
          <div 
            key={index}
            className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
              warning.active 
                ? 'bg-destructive/10 text-destructive' 
                : 'bg-muted text-muted-foreground'
            }`}
          >
            <warning.icon className="h-5 w-5" />
            <span className="text-[10px] text-center font-medium">{warning.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HealthWarnings;
