import type { CurrencyTable, CurrencyData } from './definitions';
import useSWRImmutable from 'swr/immutable';
import { Fetcher } from 'swr';

export function useSortedCurrencyData() {
  const fetcher:Fetcher<CurrencyTable> = (url:string) => fetch(url)
    .then((res) => res.json())
    .then((table) => table[0])
    .then((data) => {
      data.rates.push({
        code: "PLN",
        currency: "złoty",
        mid: 1
      });
      data.rates.sort((a:CurrencyData, b:CurrencyData) => {
        a.currency.toLowerCase() > b.currency.toLowerCase() ? 1 : -1
      });
      return data;
    })

  const urlA = "http://api.nbp.pl/api/exchangerates/tables/a/?format=json"

  const {
    data:list,
    error:error,
    isLoading:loading
  } = useSWRImmutable<CurrencyTable>(urlA, fetcher)

  return {
    currencyList: list,
    error: error,
    loading: loading
  }
}