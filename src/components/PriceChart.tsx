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
  prices: number[];
}

const PriceChart: FC<Props> = ({ prices }) => {
  const data = {
    labels: prices.map((_, i) => `#${i + 1}`),
    datasets: [
      {
        label: "Price",
        data: prices,
        borderColor: "#3b82f6", // Tailwind blue-500
        backgroundColor: "rgba(59, 130, 246, 0.2)",
        tension: 0.3, // smooth curve
        fill: true,
        pointRadius: 4,
        pointBackgroundColor: "#3b82f6",
        pointHoverRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
        labels: {
          color: "#333",
          font: { size: 14, weight: "bold" as const }, // ✅ use "bold" instead of "600"
        },
      },
      tooltip: {
        backgroundColor: "#1f2937", // dark gray
        titleColor: "#f9fafb", // light
        bodyColor: "#f9fafb",
        titleFont: { size: 14, weight: "bold" as const },
        bodyFont: { size: 12 },
      },
      title: {
        display: true,
        text: "Price Chart",
        color: "#111827",
        font: { size: 16, weight: "bold" as const },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#374151",
          font: { size: 12 },
        },
        grid: {
          color: "rgba(0,0,0,0.05)",
        },
      },
      y: {
        ticks: {
          color: "#374151",
          font: { size: 12 },
        },
        grid: {
          color: "rgba(0,0,0,0.05)",
        },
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

export default PriceChart;
