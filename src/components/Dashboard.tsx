import { useState } from "react";
import TokenSelector from "./TokenSelector";
import NumericDisplay from "./NumericDisplay";
import PriceChart from "./PriceChart";
import RSIChart from "./RSIChart";
import { TokenData } from "../types/types"; 



const tokens: TokenData[] = [
  { name: "Bitcoin", symbol: "BTC", priceHistory: [30000, 31000, 32000, 31500], rsiHistory: [45, 55, 65, 70] },
  { name: "Ethereum", symbol: "ETH", priceHistory: [2000, 2100, 2050, 2150], rsiHistory: [40, 60, 50, 65] },
  { name: "Solana", symbol: "SOL", priceHistory: [30, 32, 28, 33], rsiHistory: [35, 50, 45, 60] },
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
      <h1
        style={{
          fontSize: "28px",
          fontWeight: "bold",
          marginBottom: "20px",
          color: "#111827",
        }}
      >
        Token Dashboard
      </h1>

      <TokenSelector
        tokens={tokens}
        selectedToken={selectedToken}
        setSelectedToken={setSelectedToken}
      />

      <NumericDisplay
        price={selectedToken.priceHistory.slice(-1)[0]}
        rsi={selectedToken.rsiHistory.slice(-1)[0]}
      />

      <PriceChart prices={selectedToken.priceHistory} />
      <RSIChart rsi={selectedToken.rsiHistory} />
    </div>
  );
};

export default Dashboard;
