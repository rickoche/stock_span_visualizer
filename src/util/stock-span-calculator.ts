import Stack from "./stack.ts";

interface Bar {
  date: string;
  price: number;
  span: number;
}

class StockSpanner {
  private readonly _stack: Stack<Bar>;

  constructor() {
    this._stack = new Stack<Bar>();
  }

  public next(date: string, price: number): number {
    let span = 1;
    const currentBar: Bar = {date, price, span};

    if (this._stack.isEmpty()) {
      this._stack.push(currentBar);
    } else {
      while (!this._stack.isEmpty() && this._stack.peek()!.price <= price) {
        span += this._stack.pop()!.span;
      }
      currentBar.span = span;
      this._stack.push(currentBar);
    }

    return span;
  }
}

const stockSpanner = new StockSpanner();
export default stockSpanner;
