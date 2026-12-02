import { createContext, useContext } from 'react';
import { portfolioData } from '../data/portfolioData';

export const PortfolioDataContext = createContext(portfolioData);

export function usePortfolioData() {
  return useContext(PortfolioDataContext);
}
