import React from 'react';

interface DamageOverlayProps {
  showDamage: boolean;
}

export const DamageOverlay: React.FC<DamageOverlayProps> = ({ showDamage }) => {
  return (
    <div
      className="absolute inset-0 pointer-events-none z-5 transition-all duration-100"
      style={{
        boxShadow: showDamage
          ? 'inset 0 0 80px 30px rgba(255, 0, 50, 0.5)'
          : 'inset 0 0 0 0 rgba(255, 0, 50, 0)',
      }}
    />
  );
};
