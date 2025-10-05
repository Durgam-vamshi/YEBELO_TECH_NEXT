


import { FC } from "react";
import { Line } from "react-chartjs-2";
import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Title, Tooltip, Legend);

interface Props {
  rsi: number[];
}

const RSIChart: FC<Props> = ({ rsi }) => {
  const data = {
    labels: rsi.map((_, i) => `#${i + 1}`),
    datasets: [
      {
        label: "RSI",
        data: rsi,
        borderColor: "#ef4444", // red-500
        backgroundColor: "rgba(239, 68, 68, 0.2)",
        tension: 0.3,
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: "#ef4444",
        pointHoverRadius: 6,
      },
      {
        label: "Overbought (70)",
        data: Array(rsi.length).fill(70),
        borderColor: "#10b981", // green-500
        borderDash: [6, 6],
        fill: false,
        pointRadius: 0,
      },
      {
        label: "Oversold (30)",
        data: Array(rsi.length).fill(30),
        borderColor: "#f59e0b", // orange-500
        borderDash: [6, 6],
        fill: false,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "#374151",
          font: { size: 14, weight: "bold" as const }, // fixed
        },
      },
      tooltip: {
        backgroundColor: "#1f2937",
        titleColor: "#f9fafb",
        bodyColor: "#f9fafb",
        titleFont: { size: 14, weight: "bold" as const },
        bodyFont: { size: 12 },
      },
      title: {
        display: true,
        text: "RSI Chart",
        color: "#111827",
        font: { size: 16, weight: "bold" as const },
      },
    },
    scales: {
      x: {
        ticks: { color: "#374151", font: { size: 12 } },
        grid: { color: "rgba(0,0,0,0.05)" },
      },
      y: {
        min: 0,
        max: 100,
        ticks: { color: "#374151", font: { size: 12 } },
        grid: { color: "rgba(0,0,0,0.05)" },
      },
    },
  };

  const containerStyle: React.CSSProperties = {
    padding: "20px",
    borderRadius: "12px",
    backgroundColor: "#f3f4f6", // Tailwind gray-100
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    marginTop: "20px",
  };

  return (
    <div style={containerStyle}>
      <Line data={data} options={options} />
    </div>
  );
};

export default RSIChart;
