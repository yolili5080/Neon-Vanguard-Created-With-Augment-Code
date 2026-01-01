import React from 'react';
import { PowerUpType, POWER_UP_CONFIG } from './PowerUpModel';

interface ActiveBuffDisplay {
  type: PowerUpType;
  remainingTime: number;
}

interface GameHUDProps {
  health: number;
  maxHealth: number;
  ammo: number;
  maxAmmo: number;
  score: number;
  wave: number;
  isReloading: boolean;
  activeBuffs?: ActiveBuffDisplay[];
}

const BUFF_LABELS: Record<PowerUpType, string> = {
  health: 'Health',
  speed: 'Speed Boost',
  damage: 'Double Damage',
  shield: 'Shield',
};

const BUFF_ICONS: Record<PowerUpType, string> = {
  health: '❤',
  speed: '⚡',
  damage: '🔥',
  shield: '🛡',
};

export const GameHUD: React.FC<GameHUDProps> = ({
  health,
  maxHealth,
  ammo,
  maxAmmo,
  score,
  wave,
  isReloading,
  activeBuffs = [],
}) => {
  const healthPercent = Math.max(0, (health / maxHealth) * 100);
  const ammoPercent = (ammo / maxAmmo) * 100;

  return (
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-5 z-10">
      {/* Top HUD bar */}
      <div className="flex justify-between items-start gap-4">
        {/* Health Panel */}
        <div className="relative">
          <div
            className="px-6 py-4 border backdrop-blur-md"
            style={{
              background: 'linear-gradient(135deg, hsl(220 30% 6% / 0.9), hsl(220 30% 3% / 0.95))',
              borderColor: 'hsl(180 100% 50% / 0.4)',
              clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 0 100%)',
              boxShadow: 'inset 0 1px 0 hsl(180 100% 50% / 0.2), 0 0 20px hsl(180 100% 50% / 0.1)',
            }}
          >
            {/* Corner accent */}
            <div
              className="absolute top-0 right-0 w-5 h-5"
              style={{
                background: 'linear-gradient(135deg, transparent 50%, hsl(180 100% 50% / 0.4) 50%)',
              }}
            />
            
            <div className="flex items-center gap-4">
              {/* Health icon */}
              <div
                className="w-10 h-10 flex items-center justify-center rounded"
                style={{
                  background: 'linear-gradient(135deg, hsl(0 100% 50% / 0.3), hsl(0 100% 40% / 0.2))',
                  border: '1px solid hsl(0 100% 50% / 0.5)',
                  boxShadow: '0 0 15px hsl(0 100% 50% / 0.3)',
                }}
              >
                <span className="text-xl">♥</span>
              </div>
              
              <div>
                <div
                  className="text-xs uppercase tracking-widest mb-1"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'hsl(180 100% 60%)',
                  }}
                >
                  Vitality
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className="text-3xl font-bold tabular-nums"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: healthPercent > 30 ? 'hsl(180 100% 90%)' : 'hsl(0 100% 60%)',
                      textShadow: healthPercent > 30 
                        ? '0 0 10px hsl(180 100% 50% / 0.5)' 
                        : '0 0 15px hsl(0 100% 50% / 0.8)',
                    }}
                  >
                    {Math.max(0, Math.floor(health))}
                  </span>
                  <span className="text-sm text-muted-foreground">/ {maxHealth}</span>
                </div>
                
                {/* Health bar */}
                <div
                  className="w-40 h-2 mt-2 rounded-full overflow-hidden"
                  style={{
                    background: 'hsl(220 30% 10%)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)',
                  }}
                >
                  <div
                    className="h-full transition-all duration-200 rounded-full relative overflow-hidden"
                    style={{
                      width: `${healthPercent}%`,
                      background: healthPercent > 50
                        ? 'linear-gradient(90deg, hsl(120 100% 40%), hsl(80 100% 50%))'
                        : healthPercent > 25
                        ? 'linear-gradient(90deg, hsl(40 100% 50%), hsl(60 100% 50%))'
                        : 'linear-gradient(90deg, hsl(0 100% 45%), hsl(20 100% 50%))',
                      boxShadow: '0 0 10px currentColor',
                    }}
                  >
                    {/* Shine effect */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background: 'linear-gradient(180deg, rgba(255,255,255,0.3) 0%, transparent 50%)',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Score Panel */}
        <div
          className="px-8 py-4 border backdrop-blur-md"
          style={{
            background: 'linear-gradient(135deg, hsl(220 30% 6% / 0.9), hsl(220 30% 3% / 0.95))',
            borderColor: 'hsl(300 100% 55% / 0.4)',
            clipPath: 'polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 20px)',
            boxShadow: 'inset 0 1px 0 hsl(300 100% 55% / 0.2), 0 0 20px hsl(300 100% 55% / 0.1)',
          }}
        >
          <div
            className="absolute top-0 left-0 w-5 h-5"
            style={{
              background: 'linear-gradient(-135deg, transparent 50%, hsl(300 100% 55% / 0.4) 50%)',
            }}
          />
          
          <div
            className="text-xs uppercase tracking-widest mb-1 text-center"
            style={{
              fontFamily: 'var(--font-display)',
              color: 'hsl(300 100% 65%)',
            }}
          >
            Score
          </div>
          <div
            className="text-4xl font-bold tabular-nums text-center"
            style={{
              fontFamily: 'var(--font-display)',
              background: 'linear-gradient(180deg, hsl(180 100% 70%), hsl(300 100% 60%))',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              filter: 'drop-shadow(0 0 8px hsl(300 100% 50% / 0.5))',
            }}
          >
            {score.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Active Buffs Display - Now positioned to the right side */}
      {activeBuffs.length > 0 && (
        <div className="absolute top-32 right-5 flex flex-col gap-2">
          {activeBuffs.map((buff) => {
            const config = POWER_UP_CONFIG[buff.type];
            return (
              <div
                key={buff.type}
                className="flex items-center gap-3 px-4 py-2 rounded-lg backdrop-blur-sm"
                style={{
                  background: `linear-gradient(135deg, rgba(${buff.type === 'health' ? '0,255,0' : buff.type === 'speed' ? '0,255,255' : buff.type === 'damage' ? '255,68,0' : '136,0,255'},0.2), hsl(220 30% 6% / 0.8))`,
                  border: `1px solid rgba(${buff.type === 'health' ? '0,255,0' : buff.type === 'speed' ? '0,255,255' : buff.type === 'damage' ? '255,68,0' : '136,0,255'},0.5)`,
                  boxShadow: `0 0 15px rgba(${buff.type === 'health' ? '0,255,0' : buff.type === 'speed' ? '0,255,255' : buff.type === 'damage' ? '255,68,0' : '136,0,255'},0.2)`,
                }}
              >
                <span className="text-xl">{BUFF_ICONS[buff.type]}</span>
                <div className="flex flex-col">
                  <span
                    className="text-sm font-bold"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: 'hsl(180 100% 90%)',
                    }}
                  >
                    {BUFF_LABELS[buff.type]}
                  </span>
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-black/50 rounded-full overflow-hidden">
                      <div
                        className="h-full transition-all duration-1000"
                        style={{
                          width: `${(buff.remainingTime / (POWER_UP_CONFIG[buff.type].duration || 1)) * 100}%`,
                          backgroundColor: `hsl(${buff.type === 'health' ? '120' : buff.type === 'speed' ? '180' : buff.type === 'damage' ? '20' : '270'}, 100%, 50%)`,
                        }}
                      />
                    </div>
                    <span className="text-xs text-white/70 tabular-nums">{buff.remainingTime}s</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Advanced Crosshair */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="relative w-12 h-12">
          {/* Outer rotating ring */}
          <div
            className="absolute inset-0 border rounded-full"
            style={{
              borderColor: 'hsl(180 100% 50% / 0.3)',
              animation: 'spin 8s linear infinite',
            }}
          />
          
          {/* Corner brackets */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 48 48">
            <path d="M8 4 L4 4 L4 8" fill="none" stroke="hsl(180, 100%, 60%)" strokeWidth="2" />
            <path d="M40 4 L44 4 L44 8" fill="none" stroke="hsl(180, 100%, 60%)" strokeWidth="2" />
            <path d="M8 44 L4 44 L4 40" fill="none" stroke="hsl(180, 100%, 60%)" strokeWidth="2" />
            <path d="M40 44 L44 44 L44 40" fill="none" stroke="hsl(180, 100%, 60%)" strokeWidth="2" />
          </svg>
          
          {/* Crosshair lines */}
          <div
            className="absolute left-1/2 top-2 w-0.5 h-4 -translate-x-1/2"
            style={{
              background: 'linear-gradient(180deg, transparent, hsl(180 100% 60%))',
            }}
          />
          <div
            className="absolute left-1/2 bottom-2 w-0.5 h-4 -translate-x-1/2"
            style={{
              background: 'linear-gradient(0deg, transparent, hsl(180 100% 60%))',
            }}
          />
          <div
            className="absolute top-1/2 left-2 w-4 h-0.5 -translate-y-1/2"
            style={{
              background: 'linear-gradient(90deg, transparent, hsl(180 100% 60%))',
            }}
          />
          <div
            className="absolute top-1/2 right-2 w-4 h-0.5 -translate-y-1/2"
            style={{
              background: 'linear-gradient(-90deg, transparent, hsl(180 100% 60%))',
            }}
          />
          
          {/* Center dot */}
          <div
            className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full -translate-x-1/2 -translate-y-1/2"
            style={{
              background: 'hsl(180 100% 60%)',
              boxShadow: '0 0 8px hsl(180 100% 50%), 0 0 16px hsl(180 100% 50% / 0.5)',
            }}
          />
        </div>
      </div>

      {/* Bottom HUD bar */}
      <div className="flex justify-between items-end">
        {/* Wave indicator - moved to make room for radar */}
        <div className="ml-44">
          <div
            className="px-6 py-3 border backdrop-blur-md"
            style={{
              background: 'linear-gradient(135deg, hsl(220 30% 6% / 0.9), hsl(220 30% 3% / 0.95))',
              borderColor: 'hsl(180 100% 50% / 0.4)',
              clipPath: 'polygon(0 0, 100% 0, calc(100% - 10px) 100%, 10px 100%)',
            }}
          >
            <div
              className="text-xs uppercase tracking-widest text-center"
              style={{
                fontFamily: 'var(--font-display)',
                color: 'hsl(180 100% 60%)',
              }}
            >
              Wave
            </div>
            <div
              className="text-3xl font-bold text-center tabular-nums"
              style={{
                fontFamily: 'var(--font-display)',
                color: 'hsl(180 100% 90%)',
                textShadow: '0 0 10px hsl(180 100% 50% / 0.5)',
              }}
            >
              {wave}
            </div>
          </div>
        </div>

        {/* Ammo Panel */}
        <div className="relative">
          <div
            className="px-6 py-4 border backdrop-blur-md"
            style={{
              background: 'linear-gradient(135deg, hsl(220 30% 6% / 0.9), hsl(220 30% 3% / 0.95))',
              borderColor: 'hsl(300 100% 55% / 0.4)',
              clipPath: 'polygon(20px 0, 100% 0, 100% 100%, 0 100%, 0 20px)',
              boxShadow: 'inset 0 1px 0 hsl(300 100% 55% / 0.2), 0 0 20px hsl(300 100% 55% / 0.1)',
            }}
          >
            {/* Corner accent */}
            <div
              className="absolute top-0 left-0 w-5 h-5"
              style={{
                background: 'linear-gradient(-135deg, transparent 50%, hsl(300 100% 55% / 0.4) 50%)',
              }}
            />
            
            <div className="flex items-center gap-4">
              <div>
                <div
                  className="text-xs uppercase tracking-widest mb-1 text-right"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: 'hsl(300 100% 65%)',
                  }}
                >
                  Ammunition
                </div>
                
                {isReloading ? (
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          className="w-2 h-2 rounded-full"
                          style={{
                            background: 'hsl(50 100% 60%)',
                            animation: `pulse 0.6s ease-in-out ${i * 0.2}s infinite`,
                            boxShadow: '0 0 8px hsl(50 100% 50%)',
                          }}
                        />
                      ))}
                    </div>
                    <span
                      className="text-lg font-bold uppercase"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: 'hsl(50 100% 60%)',
                        textShadow: '0 0 10px hsl(50 100% 50% / 0.5)',
                        animation: 'pulse 1s ease-in-out infinite',
                      }}
                    >
                      Reloading
                    </span>
                  </div>
                ) : (
                  <div className="flex items-baseline gap-2 justify-end">
                    <span
                      className="text-4xl font-bold tabular-nums"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: ammo > 10 ? 'hsl(180 100% 90%)' : ammo > 5 ? 'hsl(40 100% 60%)' : 'hsl(0 100% 60%)',
                        textShadow: '0 0 10px hsl(180 100% 50% / 0.5)',
                      }}
                    >
                      {ammo}
                    </span>
                    <span className="text-lg text-muted-foreground">/ ∞</span>
                  </div>
                )}
                
                {/* Ammo bar */}
                <div
                  className="w-48 h-3 mt-2 rounded overflow-hidden relative"
                  style={{
                    background: 'hsl(220 30% 10%)',
                    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)',
                  }}
                >
                  {/* Individual ammo segments */}
                  <div className="absolute inset-0 flex gap-0.5 p-0.5">
                    {Array.from({ length: maxAmmo }).map((_, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-sm transition-all duration-100"
                        style={{
                          background: i < ammo 
                            ? 'linear-gradient(180deg, hsl(180 100% 60%), hsl(300 100% 55%))'
                            : 'hsl(220 30% 15%)',
                          boxShadow: i < ammo ? '0 0 4px hsl(180 100% 50%)' : 'none',
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>
              
              {/* Ammo icon */}
              <div
                className="w-12 h-12 flex items-center justify-center rounded"
                style={{
                  background: 'linear-gradient(135deg, hsl(300 100% 55% / 0.3), hsl(300 100% 45% / 0.2))',
                  border: '1px solid hsl(300 100% 55% / 0.5)',
                  boxShadow: '0 0 15px hsl(300 100% 55% / 0.3)',
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="8" width="16" height="8" rx="1" stroke="hsl(300, 100%, 70%)" strokeWidth="2" />
                  <rect x="6" y="10" width="2" height="4" fill="hsl(300, 100%, 70%)" />
                  <rect x="9" y="10" width="2" height="4" fill="hsl(300, 100%, 70%)" />
                  <rect x="12" y="10" width="2" height="4" fill="hsl(300, 100%, 70%)" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Controls hint - auto-hides after 4 seconds */}
      <div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 text-center px-4 py-2 rounded backdrop-blur-sm"
        style={{
          background: 'hsl(220 30% 6% / 0.6)',
          border: '1px solid hsl(180 100% 50% / 0.2)',
          animation: 'fadeOut 0.5s ease-out 4s forwards',
        }}
      >
        <span
          className="text-xs uppercase tracking-widest"
          style={{
            fontFamily: 'var(--font-display)',
            color: 'hsl(180 100% 50% / 0.6)',
          }}
        >
          WASD Move • Space Jump • R Reload • Click Shoot
        </span>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.9); }
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; pointer-events: none; visibility: hidden; }
        }
      `}</style>
    </div>
  );
};
