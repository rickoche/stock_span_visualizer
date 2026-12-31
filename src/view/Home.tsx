import {useMemo, useState} from "react";
import {useQuery} from "@tanstack/react-query";
import type {Time} from "lightweight-charts";
import TickerSelector from "../component/TickerSelector.component.tsx";
import {tickerService} from "../service/service-provider.ts";
import type TickerServiceResponse from "../model/ticker-service-response.ts";
import TickerChart from "../component/TickerChart.component.tsx";
import stockSpanner from "../util/stock-span-calculator.ts";
import type SpannedCandlestickData from "../model/spanned-candlestick-data.model.ts";

function Home() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toUpperCase();

  const {data, status, isFetching} = useQuery<TickerServiceResponse>({
    queryKey: ["searchStock", normalizedQuery],
    queryFn: () => tickerService.getQuote(normalizedQuery),
    enabled: normalizedQuery.length > 0,
    staleTime: 60_000,
  });

  const candles = useMemo<SpannedCandlestickData[]>(() => {
    const series = data?.data?.["Time Series (Daily)"];
    if (!series) return [];

    return Object.entries(series)
      .map(([date, bar]) => ({
        time: date as Time,
        open: Number(bar["1. open"]),
        high: Number(bar["2. high"]),
        low: Number(bar["3. low"]),
        close: Number(bar["4. close"]),
        span: stockSpanner.next(date, bar["4. close"])
      }))
      .filter(
        (point) =>
          Number.isFinite(point.open) &&
          Number.isFinite(point.high) &&
          Number.isFinite(point.low) &&
          Number.isFinite(point.close)
      )
      .sort((a, b) => String(a.time).localeCompare(String(b.time)));
  }, [data]);

  function handleSearch(ticker: string) {
    setQuery(ticker);
  }

  return (
    <main className="h-dvh flex flex-col py-4 overflow-hidden">
      <section className="flex-1 min-h-0 flex flex-col gap-4">
        <div className="flex flex-col items-center justify-center w-full shrink-0">
          <TickerSelector disable={isFetching} onSearch={handleSearch} />
        </div>

        <div className="flex-1 min-h-0 flex flex-col justify-center items-center">
          {status === "pending" && normalizedQuery && (
            <span className="loading loading-infinity loading-xl scale-200"></span>
          )}

          {status == "error" && (
            <div role="alert" className="alert alert-error font-mono">
              <span>Something went wrong</span>
            </div>
          )}

          {candles.length > 0 && <TickerChart data={candles}/>}
        </div>
      </section>
    </main>
  );
}

export default Home;
