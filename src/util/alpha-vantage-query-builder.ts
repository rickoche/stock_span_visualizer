import EnvironmentConfig from "../config/environment.config.ts";

export class AlphaVantageQueryBuilder {
  public static getDemoAPIQuery(
    functionName: 'TIME_SERIES_DAILY' | 'TIME_SERIES_WEEKLY' | 'TIME_SERIES_MONTHLY',
    symbol: 'IBM' | 'MSFT'
  ): string {
    const url = new URL('/query', EnvironmentConfig.ALPHA_VANTAGE_API_URL)
    url.searchParams.append('function', functionName);
    url.searchParams.append('symbol', symbol);
    url.searchParams.append('apikey', EnvironmentConfig.DEMO_API_KEY);
    return url.href;
  }
}
