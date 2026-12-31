import { useState, useEffect } from 'react';

export interface GridDeviceConfig {
  cols: number;
  rows: number;
  limit: number;
}

export interface ResponsiveGridProps {
  mobile: { cols: number; rows: number };
  tablet: { cols: number; rows: number };
  desktop: { cols: number; rows: number };
}

export function useCardGridConfig(config: ResponsiveGridProps): GridDeviceConfig | null {
  const [device, setDevice] = useState<'mobile' | 'tablet' | 'desktop' | null>(null);

  useEffect(() => {
    const updateDevice = () => {
      const width = window.innerWidth;
      if (width >= 1440) {
        setDevice('desktop');
      } else if (width >= 768) {
        setDevice('tablet');
      } else {
        setDevice('mobile');
      }
    };

    updateDevice();
    window.addEventListener('resize', updateDevice);
    return () => window.removeEventListener('resize', updateDevice);
  }, []);

  if (!device) return null; 

  const current = config[device];
  return {
    ...current,
    limit: current.cols * current.rows,
  };
}