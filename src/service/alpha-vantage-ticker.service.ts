import TickerService from "./ticker.service.ts";
import axios from "axios";
import {AlphaVantageQueryBuilder} from "../util/alpha-vantage-query-builder.ts";
import type TickerServiceResponse from "../model/ticker-service-response.ts";

export default class AlphaVantageTickerService extends TickerService {
  getQuote(symbol: string): Promise<TickerServiceResponse> {
    if (symbol !== 'IBM' && symbol !== 'MSFT') throw new Error('Unsupported symbol');
    return axios.get(AlphaVantageQueryBuilder.getDemoAPIQuery('TIME_SERIES_DAILY', symbol));
  }
}
