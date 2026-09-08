import { createContext, useContext } from 'react';

const InitialDataContext = createContext({});

export const InitialDataProvider = ({ children, data = {} }) => (
  <InitialDataContext.Provider value={data || {}}>
    {children}
  </InitialDataContext.Provider>
);

export const useInitialData = () => useContext(InitialDataContext);

export default InitialDataContext;
