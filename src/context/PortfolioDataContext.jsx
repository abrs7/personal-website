import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../data/defaultPortfolioData';
import { DEFAULT_PROJECTS } from '../data/defaultProjects';
import { fetchPortfolioData } from '../utils/api';

const INITIAL_PORTFOLIO = { ...DEFAULT_PORTFOLIO_DATA, projects: DEFAULT_PROJECTS };

const PortfolioDataContext = createContext({
  portfolio: INITIAL_PORTFOLIO,
  isRemoteLoaded: false,
  isLoading: false,
  refreshPortfolio: async () => {},
});

export const PortfolioDataProvider = ({ children }) => {
  const [portfolio, setPortfolio] = useState(INITIAL_PORTFOLIO);
  const [isRemoteLoaded, setIsRemoteLoaded] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const refreshPortfolio = useCallback(async () => {
    setIsLoading(true);
    try {
      const remote = await fetchPortfolioData();
      if (remote && typeof remote === 'object') {
        const pick = (key) =>
          Array.isArray(remote[key]) && remote[key].length
            ? remote[key]
            : DEFAULT_PORTFOLIO_DATA[key];

        setPortfolio({
          work_experiences: pick('work_experiences'),
          education: pick('education'),
          certificates: pick('certificates'),
          recommendations: pick('recommendations'),
          projects: Array.isArray(remote.projects) ? remote.projects : DEFAULT_PROJECTS,
          site_profile: pick('site_profile'),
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

// The profile is stored as a single-element section; expose it as an object.
export const useSiteProfile = () => {
  const { portfolio } = useContext(PortfolioDataContext);
  return portfolio?.site_profile?.[0] || {};
};
