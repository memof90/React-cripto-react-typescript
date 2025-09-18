import axios from "axios";
import { CryptoCurrenciesResponseShema, CryptoPriceShema } from "../shemas/crypto-shema";
import type { Pair } from "../types";

export async function getCrypto() {
  const url =
    "https://min-api.cryptocompare.com/data/top/mktcapfull?limit=20&tsym=USD";
  const {
    data: { Data },
  } = await axios(url);
  const result = CryptoCurrenciesResponseShema.safeParse(Data);
  if (!result.success) {
    console.error(result.error);
    return;
  }
  return result.data;
}

// https://min-api.cryptocompare.com/data/pricemultifull?fsyms=BTC&tsyms=USD,EUR
export async function getCryptoPrice(pair: Pair) {
  const url = `https://min-api.cryptocompare.com/data/pricemultifull?fsyms=${pair.criptocurrency}&tsyms=${pair.currency}`;
  const { data: {DISPLAY} } = await axios(url);
  const result = CryptoPriceShema.safeParse(DISPLAY[pair.criptocurrency][pair.currency]);
  if (!result.success) {
    console.error(result.error);
    return;
  }
  return result.data;
}
