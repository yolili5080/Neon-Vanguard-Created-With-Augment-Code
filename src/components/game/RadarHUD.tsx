import React from 'react';

interface EnemyBlip {
  relativeX: number;
  relativeZ: number;
  distance: number;
}

interface RadarHUDProps {
  enemies: EnemyBlip[];
  radarRange?: number;
  playerRotation: number;
}

export const RadarHUD: React.FC<RadarHUDProps> = ({
  enemies,
  radarRange = 60,
  playerRotation,
}) => {
  const radarSize = 140;
  const radarCenter = radarSize / 2;

  return (
    <div className="absolute bottom-6 left-6 z-20">
      {/* Outer glow ring */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          width: radarSize + 16,
          height: radarSize + 16,
          left: -8,
          top: -8,
          background: 'radial-gradient(circle, transparent 50%, hsl(180 100% 50% / 0.1) 70%, transparent 100%)',
          boxShadow: '0 0 30px hsl(180 100% 50% / 0.3), inset 0 0 20px hsl(180 100% 50% / 0.1)',
        }}
      />

      {/* Main radar container */}
      <div
        className="relative rounded-full border-2 overflow-hidden"
        style={{
          width: radarSize,
          height: radarSize,
          background: 'radial-gradient(circle at center, hsl(220 30% 8% / 0.95), hsl(220 30% 3% / 0.98))',
          borderColor: 'hsl(180 100% 50% / 0.6)',
          boxShadow: 'inset 0 0 30px hsl(180 100% 50% / 0.1), 0 0 20px hsl(180 100% 50% / 0.2)',
        }}
      >
        {/* Scan sweep effect */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: 'conic-gradient(from 0deg, transparent 0deg, hsl(180 100% 50% / 0.15) 30deg, transparent 60deg)',
            animation: 'radar-sweep 3s linear infinite',
          }}
        />

        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-30">
          {/* Cross lines */}
          <line x1={radarCenter} y1={0} x2={radarCenter} y2={radarSize} stroke="hsl(180, 100%, 50%)" strokeWidth="0.5" />
          <line x1={0} y1={radarCenter} x2={radarSize} y2={radarCenter} stroke="hsl(180, 100%, 50%)" strokeWidth="0.5" />
          {/* Diagonal lines */}
          <line x1={0} y1={0} x2={radarSize} y2={radarSize} stroke="hsl(180, 100%, 50%)" strokeWidth="0.3" strokeDasharray="4,4" />
          <line x1={radarSize} y1={0} x2={0} y2={radarSize} stroke="hsl(180, 100%, 50%)" strokeWidth="0.3" strokeDasharray="4,4" />
          {/* Concentric circles */}
          <circle cx={radarCenter} cy={radarCenter} r={radarCenter * 0.33} fill="none" stroke="hsl(180, 100%, 50%)" strokeWidth="0.5" strokeDasharray="2,2" />
          <circle cx={radarCenter} cy={radarCenter} r={radarCenter * 0.66} fill="none" stroke="hsl(180, 100%, 50%)" strokeWidth="0.5" strokeDasharray="2,2" />
          <circle cx={radarCenter} cy={radarCenter} r={radarCenter - 2} fill="none" stroke="hsl(180, 100%, 50%)" strokeWidth="1" />
        </svg>

        {/* Enemy blips */}
        {enemies.map((enemy, index) => {
          // Rotate relative position based on player's facing direction
          const rotatedX = enemy.relativeX * Math.cos(-playerRotation) - enemy.relativeZ * Math.sin(-playerRotation);
          const rotatedZ = enemy.relativeX * Math.sin(-playerRotation) + enemy.relativeZ * Math.cos(-playerRotation);

          // Scale to radar
          const scale = (radarCenter - 10) / radarRange;
          const blipX = radarCenter + rotatedX * scale;
          const blipY = radarCenter - rotatedZ * scale;

          // Check if within radar bounds
          const distFromCenter = Math.sqrt(
            Math.pow(blipX - radarCenter, 2) + Math.pow(blipY - radarCenter, 2)
          );
          if (distFromCenter > radarCenter - 5) return null;

          // Closer enemies are brighter
          const intensity = Math.max(0.5, 1 - enemy.distance / radarRange);

          return (
            <div
              key={index}
              className="absolute rounded-full animate-pulse"
              style={{
                left: blipX - 4,
                top: blipY - 4,
                width: 8,
                height: 8,
                background: `hsl(0 100% ${50 + intensity * 20}%)`,
                boxShadow: `0 0 ${6 + intensity * 6}px hsl(0 100% 50%), 0 0 ${12 + intensity * 8}px hsl(0 100% 50% / 0.5)`,
              }}
            />
          );
        })}

        {/* Player indicator (center) */}
        <div
          className="absolute"
          style={{
            left: radarCenter - 6,
            top: radarCenter - 8,
          }}
        >
          <svg width="12" height="16" viewBox="0 0 12 16">
            <polygon
              points="6,0 12,16 6,12 0,16"
              fill="hsl(180, 100%, 60%)"
              style={{
                filter: 'drop-shadow(0 0 4px hsl(180, 100%, 50%))',
              }}
            />
          </svg>
        </div>

        {/* Direction indicator - N */}
        <div
          className="absolute text-xs font-bold"
          style={{
            top: 4,
            left: '50%',
            transform: 'translateX(-50%)',
            color: 'hsl(180, 100%, 60%)',
            fontFamily: 'var(--font-display)',
            textShadow: '0 0 6px hsl(180, 100%, 50%)',
          }}
        >
          N
        </div>
      </div>

      {/* Label */}
      <div
        className="text-center mt-2 text-xs uppercase tracking-widest"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'hsl(180 100% 50% / 0.7)',
          textShadow: '0 0 8px hsl(180 100% 50% / 0.5)',
        }}
      >
        Radar
      </div>

      <style>{`
        @keyframes radar-sweep {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
