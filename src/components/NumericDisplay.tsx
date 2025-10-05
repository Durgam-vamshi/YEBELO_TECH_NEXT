import { FC } from "react";

interface Props {
  price: number;
  rsi: number;
}

const NumericDisplay: FC<Props> = ({ price, rsi }) => {
  const containerStyle: React.CSSProperties = {
    display: "flex",
    gap: "16px",
    marginTop: "16px",
  };

  const boxStyle: React.CSSProperties = {
    padding: "12px 20px",
    borderRadius: "12px",
    border: "1px solid #e0e0e0",
    boxShadow: "0 4px 8px rgba(0,0,0,0.05)",
    backgroundColor: "#f9f9f9",
    fontWeight: 600,
    fontSize: "16px",
    color: "#333",
    minWidth: "120px",
    textAlign: "center",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "default",
  };

  const hoverStyle: React.CSSProperties = {
    transform: "translateY(-2px)",
    boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
  };

  return (
    <div style={containerStyle}>
      <div
        style={boxStyle}
        onMouseEnter={(e) => (e.currentTarget.style.transform = hoverStyle.transform!)}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
      >
        Price: {price}
      </div>
      <div
        style={boxStyle}
        onMouseEnter={(e) => (e.currentTarget.style.transform = hoverStyle.transform!)}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
      >
        RSI: {rsi}
      </div>
    </div>
  );
};

export default NumericDisplay;
