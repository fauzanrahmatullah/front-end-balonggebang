import React from 'react';

interface VillageEmblemProps {
  size?: number;
  className?: string;
}

export const VillageEmblem: React.FC<VillageEmblemProps> = ({
  size = 44,
  className = '',
}) => {
  return (
    <img
      src="/logo-desa.png"
      alt="Logo Desa Balonggebang"
      style={{ width: size, height: size }}
      className={`rounded-full object-cover border border-slate-700/60 shadow-sm shrink-0 ${className}`}
    />
  );
};

export default VillageEmblem;