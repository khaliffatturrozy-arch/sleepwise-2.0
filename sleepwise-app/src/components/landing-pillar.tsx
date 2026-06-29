interface LandingPillarProps {
  icon: React.ReactNode;
  label: string;
  description: string;
}

export default function LandingPillar({
  icon,
  label,
  description,
}: LandingPillarProps) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <div className="flex h-10 w-10 items-center justify-center text-bronze-default">
        {icon}
      </div>
      <div className="flex flex-col gap-1">
        <span className="text-sm font-medium leading-tight text-text-primary">
          {label}
        </span>
        <span className="text-xs leading-normal text-text-secondary">
          {description}
        </span>
      </div>
    </div>
  );
}
