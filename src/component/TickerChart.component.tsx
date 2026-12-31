import {type FC, useEffect, useRef} from "react";
import {
  createChart,
  createSeriesMarkers,
  CandlestickSeries,
  ColorType,
  type DeepPartial,
  type IChartApi,
  type SeriesMarker,
  type Time,
  type TimeChartOptions,
} from "lightweight-charts";
import useTheme, {type ThemeKey} from "../hook/use-theme.hook.ts";
import type SpannedCandlestickData from "../model/spanned-candlestick-data.model.ts";

interface TickerChartData {
  data: SpannedCandlestickData[];
}

const themes = {
  light: {
    layout: {
      background: {type: ColorType.Solid, color: "#ffffff"},
      textColor: "#1f2937",
    },
    grid: {
      vertLines: {color: "#f1f5f9"},
      horzLines: {color: "#f1f5f9"},
    },
    rightPriceScale: {borderColor: "#e2e8f0"},
    timeScale: {borderColor: "#e2e8f0"},
  },
  dark: {
    layout: {
      background: {type: ColorType.Solid, color: "#05070f"},
      textColor: "#e0f2fe",
    },
    grid: {
      vertLines: {color: "#111b33"},
      horzLines: {color: "#111b33"},
    },
    rightPriceScale: {borderColor: "#00f0ff"},
    timeScale: {borderColor: "#00f0ff"},
  },
} satisfies Record<ThemeKey, DeepPartial<TimeChartOptions>>;

const TickerChart: FC<TickerChartData> = ({data}: TickerChartData) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const systemTheme = useTheme();
  const initialThemeRef = useRef<ThemeKey>(systemTheme);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const chart = createChart(container, {
      autoSize: true,
      ...themes[initialThemeRef.current],
    });
    chartRef.current = chart;

    const series = chart.addSeries(CandlestickSeries, {
      upColor: "#16a34a",
      downColor: "#dc2626",
      borderVisible: false,
      wickUpColor: "#16a34a",
      wickDownColor: "#dc2626",
    });

    series.setData(data);

    const markers: SeriesMarker<Time>[] = data.flatMap((bar): SeriesMarker<Time>[] => {
      if (bar.close > bar.open) {
        return [{
          time: bar.time,
          position: "aboveBar",
          shape: "arrowUp",
          color: "#16a34a",
          text: String(bar.span),
        }];
      }
      if (bar.close < bar.open) {
        return [{
          time: bar.time,
          position: "belowBar",
          shape: "arrowDown",
          color: "#dc2626",
          text: String(bar.span),
        }];
      }
      return [];
    });

    createSeriesMarkers(series, markers);
    chart.timeScale().fitContent();

    return () => {
      chart.remove();
      chartRef.current = null;
    };
  }, [data]);

  useEffect(() => {
    chartRef.current?.applyOptions(themes[systemTheme]);
  }, [systemTheme]);

  return <div ref={containerRef} className="w-full h-full min-h-0"/>;
};

export default TickerChart;
