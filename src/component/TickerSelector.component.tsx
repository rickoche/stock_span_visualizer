import {type FC, useRef} from "react";

interface SearchStockProps {
  disable: boolean;
  onSearch: (ticker: string) => void;
}

const TickerSelector: FC<SearchStockProps> = ({disable = false, onSearch}) => {
  const selectRef = useRef<HTMLSelectElement>(null);

  function handleSearch() {
    const selectedSymbol = selectRef.current!.value;
    if (!selectedSymbol) return;
    onSearch(selectedSymbol);
  }

  return (
    <div>
      <select ref={selectRef} className="select min-w-60" name="symbol" id="symbol" disabled={disable} onChange={handleSearch}>
        <option selected={true} value="">Select Symbol</option>
        <option value="IBM">IBM</option>
        <option value="MSFT">MSFT</option>
      </select>
    </div>
  );
}

export default TickerSelector;
