import { Progress } from '@/components/ui/progress';

export function FarmPlot({ plant }) {
  const growthPercentage = Math.max(0, (45 - plant.daysToHarvest) / 45 * 100);
  const growthFactor = growthPercentage / 100;
  const side = Math.sqrt(plant.plotSize).toFixed(1);

  return (
    <div className="flex flex-col items-center justify-center w-full aspect-square p-2">
      <style>
        {`
          @keyframes sway {
            0%, 100% { transform: rotate(-2deg); }
            50% { transform: rotate(2deg); }
          }
          @keyframes grow-leaf {
            from { transform: scale(0.1); opacity: 0; }
            to { transform: scale(1); opacity: 1; }
          }
          .plant-growth {
            transform-origin: 50% 100%;
          }
          .leaf {
            animation: grow-leaf 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            transform-origin: bottom center;
          }
        `}
      </style>
      <div className="font-bold text-lg text-primary text-center">{plant.name}</div>
      <div className="text-xs text-center text-muted-foreground mb-1">{side} ม. x {side} ม.</div>
      
      <svg viewBox="0 0 200 200" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
        {/* Soil */}
        <ellipse cx="100" cy="140" rx="40" ry="10" fill="#A0522D" />
        
        {/* Plant */}
        <g 
          className="plant-growth" 
          style={{ 
            transform: `scaleY(${growthFactor})`, 
            animation: `sway 4s ease-in-out infinite`,
            transformOrigin: "100 140"
          }}
        >
          {/* Stem */}
          <line x1="100" y1="140" x2="100" y2="100" stroke="#3a5f0b" strokeWidth="4" />

          {/* Leaves */}
          <g className="leaf">
            <path d="M 100 125 C 80 120, 70 105, 75 95 C 85 105, 95 115, 100 125 Z" fill="#6B8E23" />
            <path d="M 100 125 C 120 120, 130 105, 125 95 C 115 105, 105 115, 100 125 Z" fill="#556B2F" />
          </g>
           {growthFactor > 0.5 && (
            <g className="leaf" style={{animationDelay: '0.2s'}}>
              <path d="M 100 115 C 85 110, 75 95, 80 85 C 88 95, 95 105, 100 115 Z" fill="#6B8E23" />
              <path d="M 100 115 C 115 110, 125 95, 120 85 C 112 95, 105 105, 100 115 Z" fill="#556B2F" />
            </g>
           )}
           {growthFactor > 0.8 && (
            <g className="leaf" style={{animationDelay: '0.4s'}}>
              <path d="M 100 105 C 90 100, 85 90, 90 80 C 95 88, 98 98, 100 105 Z" fill="#6B8E23" />
              <path d="M 100 105 C 110 100, 115 90, 110 80 C 105 88, 102 98, 100 105 Z" fill="#556B2F" />
            </g>
           )}
        </g>
      </svg>

      <div className="w-full mt-2 px-4">
          <div className="text-xs text-center text-muted-foreground mb-1">เก็บเกี่ยวใน {plant.daysToHarvest} วัน</div>
          <Progress value={growthPercentage} className="h-2" />
      </div>
    </div>
  );
}
