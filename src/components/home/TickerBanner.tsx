import { useGetLiveStocks } from "@/services/modules/client-access.service";
import React from "react";

const TickerBanner: React.FC = () => {
  // const stockData = [
  //   { name: "SENSEX", value: "79,408.50", change: 855.3, percent: 1.09 },
  //   { name: "NIFTY 50", value: "24,125.55", change: 273.9, percent: 1.15 },
  //   { name: "NIFTY Bank", value: "53,304.50", change: 1014.3, percent: 1.87 },
  //   { name: "NIFTY Midcap 100", value: "53,974.45", change: 1316.65, percent: 2.50 }
  // ];
  const { data: stockData, isLoading, isError } = useGetLiveStocks();
  if (isLoading) return <div className="p-4">Loading live data...</div>;
  if (isError) return <div className="p-4 text-red-500">Failed to load live data.</div>;

  return (
    <div className="w-full bg-white shadow overflow-hidden">
      <div className="animate-marquee py-2">
        {stockData && stockData.map((item, index) => (
          <div key={index} className="flex items-center mx-6">
            <span className="font-bold">{item.index}</span>
            <span className="ml-2">{item.current.toLocaleString()}</span>
            <span
              className={`ml-2 ${item.change > 0 ? "text-green-600" : item.change < 0 ? "text-red-600" : "text-gray-500"
                }`}
            >
              {item.change > 0 ? "▲" : item.change < 0 ? "▼" : "—"}{" "}
              {item.change.toFixed(2)} ({item.percentChange.toFixed(2)}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TickerBanner;
