import type TickerMetadata from "./ticker-metadata.ts";
import type TickerQuote from "./ticker-quote.model.ts";

export default interface TickerServiceResponse {
  data: {
    "Meta Data": TickerMetadata;
    "Time Series (Daily)": TickerQuote[];
  }
}
