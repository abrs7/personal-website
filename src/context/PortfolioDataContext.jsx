import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolioData';
import { fetchPortfolioData } from '../utils/api';

const PortfolioDataContext = createContext({
  portfolio: DEFAULT_PORTFOLIO_DATA,
  isRemoteLoaded: false,
  isLoading: false,
  refreshPortfolio: async () => {},
});

export const PortfolioDataProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState(DEFAULT_PORTFOLIO_DATA);
  const [isRemoteLoaded, setIsRemoteLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const refreshPortfolio = useCallback(async () => {
    setIsLoading(true);
    try {
      const remote = await fetchPortfolioData();
      if (remote && typeof remote === 'object') {
        setPortfolio({
          work_experiences: Array.isArray(remote.work_experiences)
            ? remote.work_experiences
            : DEFAULT_PORTFOLIO_DATA.work_experiences,
          education: Array.isArray(remote.education)
            ? remote.education
            : DEFAULT_PORTFOLIO_DATA.education,
          certificates: Array.isArray(remote.certificates)
            ? remote.certificates
            : DEFAULT_PORTFOLIO_DATA.certificates,
          recommendations: Array.isArray(remote.recommendations)
            ? remote.recommendations
            : DEFAULT_PORTFOLIO_DATA.recommendations,
        });
        setIsRemoteLoaded(true);
      }
    } catch {
      // Static fallback stays active if FastAPI backend is offline (e.g., static GitHub Pages)
      setIsRemoteLoaded(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshPortfolio();
  }, [refreshPortfolio]);

  return (
    <PortfolioDataContext.Provider
      value={{ portfolio, isRemoteLoaded, isLoading, refreshPortfolio }}
    >
      {children}
    </PortfolioDataContext.Provider>
  );
};

export const usePortfolioData = () => useContext(PortfolioDataContext);
