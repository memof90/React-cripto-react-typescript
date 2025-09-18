import { useEffect } from "react";
import CriptoSearchForm from "./components/CriptoSearchForm"
import { useCrytoStore } from "./store/store"
import CryptoPriceDisplay from "./components/CryptoPriceDisplay";



function App() {

 const fetchCrypto = useCrytoStore((state) => state.fetchCrypto);

 useEffect(() => {
  fetchCrypto()
 }, [fetchCrypto])

  return (
    <>
      <div className="container">
        <h1 className="app-title">
           Live <span>Crypto</span> Price Calculator
        </h1>
        <div className="content">
          <CriptoSearchForm />
          <CryptoPriceDisplay />
        </div>
      </div>
    </>
  )
}

export default App
