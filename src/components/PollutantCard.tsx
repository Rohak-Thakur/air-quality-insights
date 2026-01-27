interface PollutantCardProps {
  name: string;
  value: number;
  unit: string;
  color: string;
}

const PollutantCard = ({ name, value, unit, color }: PollutantCardProps) => {
  return (
    <div className="flex items-center justify-between py-2">
      <span 
        className="text-xs font-semibold px-2 py-1 rounded"
        style={{ backgroundColor: `${color}20`, color: color }}
      >
        {name}
      </span>
      <div className="text-right">
        <span className="text-lg font-bold" style={{ color }}>
          {value}
        </span>
        <span className="text-xs text-muted-foreground ml-1">{unit}</span>
      </div>
    </div>
  );
};

export default PollutantCard;
