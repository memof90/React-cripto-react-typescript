import { useMemo } from "react";
import { useCrytoStore } from "../store/store";
import Spinner from "./Spinner";

const CryptoPriceDisplay = () => {
  const cryptoData = useCrytoStore((state) => state.result);
    const loading = useCrytoStore((state) => state.loading);
  const hasResult = useMemo(
    () =>
      !!cryptoData &&
      typeof cryptoData.PRICE !== "undefined" &&
      cryptoData.PRICE !== "",
    [cryptoData]
  );

  return (
    <div className="result-wrapper">
      { loading ? <Spinner /> : hasResult && (
        <>
          <h2>Quote</h2>
          <div className="result">
            <img
              src={`https://www.cryptocompare.com${cryptoData.IMAGEURL}`}
              alt=""
            />
            <div>
              <p>
                The price is: <span>{cryptoData.PRICE}</span>
              </p>
              <p>
                The price more hight to day: <span>{cryptoData.HIGHDAY}</span>
              </p>
              <p>
                The price more hight to lowday: <span>{cryptoData.LOWDAY}</span>
              </p>
              <p>
                Change last 24 hours: <span>{cryptoData.CHANGEPCT24HOUR}</span>
              </p>
              <p>
                Last update: <span>{cryptoData.LASTUPDATE}</span>
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default CryptoPriceDisplay;
