import React, { useEffect, useState } from "react";
import { getCoinData, marketChart, searchCoin } from "../../services/cryptoAPI";
import toast from "react-hot-toast";
import { RotatingLines } from "react-loader-spinner";
import styles from "./Search.module.css";

function Search({ currency, setCurrency, setChart }) {
  const [text, setText] = useState("");
  const [coins, setCoins] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const showHandler = async (coin) => {
    try {
      const res = await fetch(marketChart(coin.id));
      const json = await res.json();
      const resc = await fetch(getCoinData(coin.id));
      const marketJson = await resc.json();
      const marketCoin =
        Array.isArray(marketJson) && marketJson.length ? marketJson[0] : {};
      setChart({ ...json, coin: marketCoin });
    } catch (error) {
      setChart(null);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const controller = new AbortController();
    setCoins([]);

    if (!text) {
      setIsLoading(false);
      return;
    }
    const search = async () => {
      try {
        const res = await fetch(searchCoin(text), {
          signal: controller.signal,
        });
        const json = await res.json();
        if (json.coins) {
          setCoins(json.coins);
          setIsLoading(false);
        } else toast.error(json.status.error_message);
      } catch (error) {
        if (error.name !== "AbortError") {
          toast.error(error.message);
        }
      }
    };
    setIsLoading(true);
    search();
    return () => controller.abort();
  }, [text]);

  return (
    <div className={styles.searchBox}>
      <input
        type="text"
        placeholder="Search"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <select value={currency} onChange={(e) => setCurrency(e.target.value)}>
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="jpy">JPY</option>
      </select>
      {(!!coins.length || isLoading) && (
        <div className={styles.searchResult}>
          {isLoading && (
            <RotatingLines
              width="50px"
              height="50px"
              strokeWidth="2"
              strokeColor="#3874ff"
            />
          )}
          <ul>
            {coins.map((coin) => (
              <li key={coin.id} onClick={() => showHandler(coin)}>
                <img src={coin.thumb} alt={coin.name} />
                <p>{coin.name}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default Search;