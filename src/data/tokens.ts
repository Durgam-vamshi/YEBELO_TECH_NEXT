import { TokenData } from "../types";

export const tokens: TokenData[] = [
  {
    name: "Token A",
    symbol: "TKA",
    priceHistory: [100, 102, 101, 105, 107, 106, 110],
    rsiHistory: [40, 50, 45, 60, 65, 70, 75],
  },
  {
    name: "Token B",
    symbol: "TKB",
    priceHistory: [200, 202, 198, 205, 207, 210, 215],
    rsiHistory: [30, 35, 40, 50, 60, 65, 70],
  },
  {
    name: "Token C",
    symbol: "TKC",
    priceHistory: [50, 52, 51, 53, 55, 54, 56],
    rsiHistory: [20, 25, 30, 35, 40, 50, 55],
  },
  {
    name: "Token D",
    symbol: "TKD",
    priceHistory: [300, 305, 310, 308, 312, 315, 320],
    rsiHistory: [45, 50, 55, 60, 65, 70, 75],
  },
  {
    name: "Token E",
    symbol: "TKE",
    priceHistory: [150, 152, 155, 153, 157, 160, 162],
    rsiHistory: [35, 40, 45, 50, 55, 60, 65],
  },
];
