import React from 'react';

interface GameMenuProps {
  isGameOver: boolean;
  score: number;
  wave: number;
  onStart: () => void;
}

export const GameMenu: React.FC<GameMenuProps> = ({
  isGameOver,
  score,
  wave,
  onStart,
}) => {
  return (
    <div className="absolute inset-0 bg-background/90 backdrop-blur-md flex flex-col justify-center items-center z-20">
      <div className="text-center">
        <h1 className="font-display text-6xl md:text-7xl font-black tracking-[0.2em] mb-4 neon-text text-primary uppercase">
          {isGameOver ? 'System Failure' : 'Neon Vanguard'}
        </h1>

        {isGameOver ? (
          <div className="mb-8">
            <p className="font-body text-xl text-muted-foreground mb-2">
              Final Score: <span className="text-primary font-bold">{score.toLocaleString()}</span>
            </p>
            <p className="font-body text-xl text-muted-foreground">
              Wave Reached: <span className="text-secondary font-bold">{wave}</span>
            </p>
          </div>
        ) : (
          <p className="font-body text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            <span className="text-primary">WASD</span> to Move | <span className="text-primary">Mouse</span> to Aim |{' '}
            <span className="text-primary">Click</span> to Shoot | <span className="text-primary">R</span> to Reload |{' '}
            <span className="text-primary">Space</span> to Jump
          </p>
        )}

        <button
          onClick={onStart}
          className="game-button"
        >
          {isGameOver ? 'Reboot System' : 'Initialize Mission'}
        </button>

        <div className="mt-12 flex justify-center gap-8 text-muted-foreground font-body text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-neon-red animate-pulse" />
            <span>Eliminate Hostiles</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-neon-cyan animate-pulse" />
            <span>Survive Waves</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-neon-magenta animate-pulse" />
            <span>Maximize Score</span>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 border-l-2 border-t-2 border-primary/30" />
      <div className="absolute top-10 right-10 w-20 h-20 border-r-2 border-t-2 border-primary/30" />
      <div className="absolute bottom-10 left-10 w-20 h-20 border-l-2 border-b-2 border-primary/30" />
      <div className="absolute bottom-10 right-10 w-20 h-20 border-r-2 border-b-2 border-primary/30" />

      {/* Scan line effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
        <div className="absolute left-0 right-0 h-px bg-primary animate-scan-line" />
      </div>
    </div>
  );
};
