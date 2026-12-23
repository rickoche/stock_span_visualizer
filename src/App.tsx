import { useEffect, useRef, useState } from "react"
import Stack from "./stack";

type Price = {
  id: string;
  value: number;
  span?: number
}

type Pair = {
  price: Price,
  day: number,
}

function App() {
  const priceInputRef = useRef<HTMLInputElement>(null);
  const [dayCount, setDayCount] = useState(1);
  const [prices, setPrices] = useState<Price[]>([]);
  const [stack, setStack] = useState<Stack<Pair>>(new Stack<Pair>());

  useEffect(() => {
    console.log(prices)
  }, [prices])

  const addPrice = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    const priceValue = formData.get("price")!.toString();
    const value = Number(priceValue);
    const price: Price = {
      id: crypto.randomUUID(),
      value: value
    }

    let count = 1;

    if (stack.isEmpty()) {
      const pair: Pair = {
        price: price,
        day: count,
      }
      stack.push(pair);
    } else {
      while (!stack.isEmpty() && stack.peek()!.price.value <= value) {
        count += stack.pop()!.day;
      }

      stack.push({
        price: price,
        day: count
      })
    }

    price.span = count;

    setPrices(prev => [...prev, price]);
    setDayCount(prev => prev + 1);
  }

  const handleReset = () => {
    if (priceInputRef.current) {
      priceInputRef.current.value = "";
    }
    setDayCount(1);
    setPrices([]);
    setStack(new Stack<Pair>());
  };

  return (
    <div className="max-w-xs mx-auto">
      <main className="m-4 flex flex-col gap-4">
        <form className="flex flex-col gap-1" onSubmit={addPrice}>
          <label className="pb-2 text-center" htmlFor="price">
            Enter Price for day {dayCount}
          </label>
          <input
            className="border rounded-md rounded-t-xl p-2 text-center"
            ref={priceInputRef}
            type="number"
            name="price"
            id="price"
            min="1"
            max="100"
            required
          />
          <div className="flex flex-row gap-1">
            <button className="flex-1/2 border rounded-md rounded-bl-xl p-2" type="submit">
              Add Price
            </button>
            <button className="flex-1/2 border rounded-md rounded-br-xl p-2" onClick={handleReset}>
              Reset
            </button>
          </div>
        </form>

        <div>
          {prices.length == 0 ? <></> : <p>Prices:</p>}
          <div className="flex flex-col gap-1">
            {prices.map((price: Price, index) => <div className="text-center border rounded-md"><p className="p-2">Day {index + 1} | Span: {price.span} | {price.value}</p></div>)}
          </div>
        </div>
      </main>
    </div>
  )
}

export default App
