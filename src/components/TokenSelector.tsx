import { Dispatch, FC, SetStateAction } from "react";
import { TokenData } from "../types";

interface Props {
  tokens: TokenData[];
  selectedToken: TokenData;
  setSelectedToken: Dispatch<SetStateAction<TokenData>>;
}

const TokenSelector: FC<Props> = ({ tokens, selectedToken, setSelectedToken }) => {
  const selectStyle: React.CSSProperties = {
    padding: "10px 16px",
    borderRadius: "12px",
    border: "1px solid #d1d5db", // Tailwind gray-300
    backgroundColor: "#f9fafb", // gray-50
    fontSize: "16px",
    fontWeight: 600,
    color: "#111827", // gray-900
    cursor: "pointer",
    outline: "none",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
    transition: "all 0.2s",
  };

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const token = tokens.find((t) => t.symbol === e.target.value);
    if (token) setSelectedToken(token);
  };

  return (
    <select style={selectStyle} value={selectedToken.symbol} onChange={handleChange}>
      {tokens.map((token) => (
        <option key={token.symbol} value={token.symbol}>
          {token.name} ({token.symbol})
        </option>
      ))}
    </select>
  );
};

export default TokenSelector;
