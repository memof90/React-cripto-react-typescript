import type { z } from "zod";

export type Currency = z.infer<typeof import("../shemas/crypto-shema").cryptoSchema>;
export type CryptoCurrency = z.infer<typeof import("../shemas/crypto-shema").CryptoCurrencyResponseShema>;
export type Pair = z.infer<typeof import("../shemas/crypto-shema").PairShema>;
export type CryptoPrice = z.infer<typeof import("../shemas/crypto-shema").CryptoPriceShema>;