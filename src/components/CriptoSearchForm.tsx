import { useState, type ChangeEvent, type FormEvent } from "react";
import { currencies } from "../data";
import { useCrytoStore } from "../store/store";
import type { Pair } from "../types";
import ErrorMessage from "./ErrorMessage";

const CriptoSearchForm = () => {
  const crytocurrencies = useCrytoStore((state) => state.cryptocurrencies);
  const fetchCryptoPrice = useCrytoStore((state) => state.fetchCrytoPrice);

  const [pair, setPair] = useState<Pair>({
    currency: "",
    criptocurrency: "",
  });

  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setPair({
      ...pair,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (Object.values(pair).includes("")) {
      setError("All fields are required");
      return;
    }
    setError(null);
    fetchCryptoPrice(pair);
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <div className="field">
        <label htmlFor="currency">Coin</label>
        <select name="currency" id="currency" onChange={handleChange} value={pair.currency}>
          <option value="">--- Selected ---</option>
          {currencies.map((currency) => (
            <option key={currency.code} value={currency.code}>
              {currency.name}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="criptocurrency">Cripto currency</label>
        <select
          name="criptocurrency"
          id="criptocurrency"
          onChange={handleChange}
          value={pair.criptocurrency}
        >
          <option value="">--- Selected ---</option>
          {crytocurrencies.map((crypto) => (
            <option key={crypto.CoinInfo.FullName} value={crypto.CoinInfo.Name}>
              {crypto.CoinInfo.FullName}
            </option>
          ))}
        </select>
      </div>
      <input type="submit" value="quote" />
    </form>
  );
};

export default CriptoSearchForm;
