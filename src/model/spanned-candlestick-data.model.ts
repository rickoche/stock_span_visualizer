import type {CandlestickData} from "lightweight-charts";

export default interface SpannedCandlestickData extends CandlestickData {
  span: number
}
