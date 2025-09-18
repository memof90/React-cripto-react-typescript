import { create } from "zustand";
import { devtools } from "zustand/middleware";
import type { CryptoCurrency, CryptoPrice } from "../types";
import { getCrypto, getCryptoPrice } from "../services/Crypto.service";
import type { Pair } from '../types/index';

type CryptoStore = {
  cryptocurrencies: CryptoCurrency[];
  result: CryptoPrice;
  loading: boolean;
  fetchCrypto: () => Promise<void>;
  fetchCrytoPrice: (pair: Pair) => Promise<void>
};

export const useCrytoStore = create<CryptoStore>()(
  devtools((set) => ({
    cryptocurrencies: [],
    loading: false,
    result: {} as CryptoPrice,
    fetchCrypto: async () => {
      const crytoCurrencies = await getCrypto();
      set(() => ({
        cryptocurrencies: crytoCurrencies,
      }));
    },
    fetchCrytoPrice: async (pair: Pair) => {
        set(() => ({
        loading: true
      }));
      const crytoPrice = await getCryptoPrice(pair);
      console.log(crytoPrice);
      set(() => ({
        result: crytoPrice,
        loading: false
      }));
    }
  }))
);
