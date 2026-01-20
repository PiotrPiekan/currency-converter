export type CurrencyTable = {
  table: string;
  no: string;
  effectiveDate: string;
  rates: CurrencyData[];
}

export type CurrencyData = {
  code: string;
  currency: string;
  mid: number;
}