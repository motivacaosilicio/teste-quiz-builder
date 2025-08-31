import React, { createContext, useContext, ReactNode } from 'react';
import { useFunnelSession, UseFunnelSessionReturn } from '../hooks/useFunnelSession';

const FunnelSessionContext = createContext<UseFunnelSessionReturn | undefined>(undefined);

interface FunnelSessionProviderProps {
  children: ReactNode;
}

export const FunnelSessionProvider: React.FC<FunnelSessionProviderProps> = ({ children }) => {
  const sessionValue = useFunnelSession();

  return (
    <FunnelSessionContext.Provider value={sessionValue}>
      {children}
    </FunnelSessionContext.Provider>
  );
};

export const useFunnelSessionContext = (): UseFunnelSessionReturn => {
  const context = useContext(FunnelSessionContext);
  if (context === undefined) {
    throw new Error('useFunnelSessionContext must be used within a FunnelSessionProvider');
  }
  return context;
};

// Export the hook for external use
export { useFunnelSession };