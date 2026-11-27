import React from "react";
import Routes from "./Routes";
import { PortfolioDataProvider } from "./context/PortfolioDataContext";

function App() {
  return (
    <PortfolioDataProvider>
      <Routes />
    </PortfolioDataProvider>
  );
}

export default App;
