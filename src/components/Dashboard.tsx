import { useState } from "react";
import TokenSelector from "./TokenSelector";
import NumericDisplay from "./NumericDisplay";
import PriceChart from "./PriceChart";
import RSIChart from "./RSIChart";
import { TokenData } from "../types";

const tokens: TokenData[] = [
  { name: "Bitcoin", symbol: "BTC", prices: [30000, 31000, 32000, 31500], rsi: [45, 55, 65, 70] },
  { name: "Ethereum", symbol: "ETH", prices: [2000, 2100, 2050, 2150], rsi: [40, 60, 50, 65] },
  { name: "Solana", symbol: "SOL", prices: [30, 32, 28, 33], rsi: [35, 50, 45, 60] },
];

const Dashboard = () => {
  const [selectedToken, setSelectedToken] = useState<TokenData>(tokens[0]);

  const containerStyle: React.CSSProperties = {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "20px",
    fontFamily: "Arial, sans-serif",
  };

  return (
    <div style={containerStyle}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px", color: "#111827" }}>
        Token Dashboard
      </h1>

      <TokenSelector tokens={tokens} selectedToken={selectedToken} setSelectedToken={setSelectedToken} />

      <NumericDisplay price={selectedToken.prices.slice(-1)[0]} rsi={selectedToken.rsi.slice(-1)[0]} />

      <PriceChart prices={selectedToken.prices} />
      <RSIChart rsi={selectedToken.rsi} />
    </div>
  );
};

export default Dashboard;
