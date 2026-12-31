import type TickerServiceResponse from "../model/ticker-service-response.ts";

export default abstract class TickerService {
  abstract getQuote(symbol: string): Promise<TickerServiceResponse>;
}
