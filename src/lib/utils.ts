import { CurrencyData } from './definitions'

export function convertCurrency(amountFrom:number, rateFrom:number, rateTo:number) : number {
  return (amountFrom * rateFrom / rateTo);
}

export function getCurrency(currencyData:CurrencyData[], code:string) : CurrencyData {
  return currencyData.find((currency) => currency.code === code) ?? {code: "MON", currency: "pieniądze z monopoly", mid: 999999}
}