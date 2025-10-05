"use client";
import { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

interface Trade {
  token: string;
  price: number;
  rsi: number;
  block_time: string;
}

const Home = () => {
  const predefinedTokens = ["BTC", "ETH", "SOL", "ADA", "BNB"];
  const [trades, setTrades] = useState<Trade[]>([]);
  const [selectedToken, setSelectedToken] = useState<string>(predefinedTokens[0]);

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:4040/ws");

    ws.onopen = () => console.log("connected to RSI WebSocket");

    ws.onmessage = (event) => {
      try {
        const data: Trade = JSON.parse(event.data);
        setTrades((prev) => [data, ...prev].slice(0, 200))
      } catch (err) {
        console.error("Error parsing message:", err);
      }
    };

    ws.onerror = (err) => console.error("WebSocket Error:", err);
    ws.onclose = () => console.warn("WebSocket closed");

    return () => ws.close();
  }, []);

  // Merge predefined tokens with tokens from trades
  const tokenOptions = Array.from(
    new Set([...predefinedTokens, ...trades.map((t) => t.token)])
  );

  // Ensure selectedToken exists
  useEffect(() => {
    if (!tokenOptions.includes(selectedToken)) {
      setSelectedToken(tokenOptions[0]);
    }
  }, [tokenOptions, selectedToken]);

  // Filter trades for selected token
  const filteredTrades = trades.filter((t) => t.token === selectedToken);

  // Latest trade for numeric display
  const latestTrade = filteredTrades[0];

  // Chart data (reverse for chronological order)
  const chartData = [...filteredTrades]
    .reverse()
    .map((t) => ({
      price: t.price,
      rsi: t.rsi,
      time: new Date(parseInt(t.block_time) * 1000).toLocaleTimeString(),
    }));

  const pageStyle: React.CSSProperties = {
    minHeight: "100vh",
    padding: "40px 20px",
    backgroundColor: "#1f2937",
    color: "#f9fafb",
    fontFamily: "Arial, sans-serif",
  };

  const headerStyle: React.CSSProperties = {
    fontSize: "32px",
    fontWeight: "bold",
    marginBottom: "20px",
    textAlign: "center",
  };

  const numericBoxStyle: React.CSSProperties = {
    display: "flex",
    gap: "32px",
    marginBottom: "20px",
    flexWrap: "wrap",
  };

  const valueBoxStyle: React.CSSProperties = {
    backgroundColor: "#374151",
    padding: "16px",
    borderRadius: "8px",
    minWidth: "150px",
    textAlign: "center",
  };

  return (
    <div style={pageStyle}>
      <h1 style={headerStyle}>Crypto Dashboard</h1>

      {/* Token selector */}
      <div style={{ marginBottom: "16px" }}>
        <label style={{ fontWeight: "bold", marginRight: "8px" }}>Select Token:</label>
        <select
          value={selectedToken}
          onChange={(e) => setSelectedToken(e.target.value)}
          style={{
            padding: "4px 8px",
            fontSize: "16px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        >
          {tokenOptions.map((token) => (
            <option key={token} value={token}>
              {token}
            </option>
          ))}
        </select>
      </div>

      {/* Current Values Numeric Display */}
      {latestTrade && (
        <div style={numericBoxStyle}>
          <div style={valueBoxStyle}>
            <div style={{ fontWeight: "bold", marginBottom: "4px" }}>Price</div>
            <div style={{ fontSize: "20px" }}>{latestTrade.price}</div>
          </div>
          <div style={valueBoxStyle}>
            <div style={{ fontWeight: "bold", marginBottom: "4px" }}>RSI</div>
            <div style={{ fontSize: "20px" }}>{latestTrade.rsi.toFixed(2)}</div>
            <div style={{ marginTop: "4px", color: latestTrade.rsi > 70 ? "red" : latestTrade.rsi < 30 ? "green" : "#f9fafb" }}>
              {latestTrade.rsi > 70
                ? "Overbought"
                : latestTrade.rsi < 30
                ? "Oversold"
                : "Neutral"}
            </div>
          </div>
        </div>
      )}

      {/* Table */}
      <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "32px" }}>
        <thead>
          <tr style={{ backgroundColor: "#374151" }}>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Price (SOL)</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>RSI</th>
            <th style={{ border: "1px solid #ddd", padding: "8px" }}>Time</th>
          </tr>
        </thead>
        <tbody>
          {filteredTrades.map((trade, i) => (
            <tr key={i}>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>{trade.price}</td>
              <td
                style={{
                  border: "1px solid #ddd",
                  padding: "8px",
                  color: trade.rsi > 70 ? "red" : trade.rsi < 30 ? "green" : "#f9fafb",
                  fontWeight: "bold",
                }}
              >
                {trade.rsi.toFixed(2)}
              </td>
              <td style={{ border: "1px solid #ddd", padding: "8px" }}>
                {new Date(parseInt(trade.block_time) * 1000).toLocaleTimeString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Charts */}
      <div style={{ display: "flex", gap: "32px", flexWrap: "wrap" }}>
        <div style={{ flex: 1, minWidth: "400px", height: "300px" }}>
          <h2>Price Chart</h2>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={["auto", "auto"]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="price" stroke="#8884d8" dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div style={{ flex: 1, minWidth: "400px", height: "300px" }}>
          <h2>RSI Chart</h2>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis domain={[0, 100]} />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="rsi" stroke="#82ca9d" dot={false} />
              {/* Overbought/oversold lines */}
              <Line
                type="monotone"
                dataKey={() => 70}
                stroke="red"
                dot={false}
                strokeDasharray="5 5"
              />
              <Line
                type="monotone"
                dataKey={() => 30}
                stroke="green"
                dot={false}
                strokeDasharray="5 5"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Home;
