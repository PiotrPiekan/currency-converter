'use client'

import Converter from "./converter"
import { useSortedCurrencyData } from '@/lib/data'
import Loading from './loading-page'
import Error from './error-page'

export default function ConverterWrapper() {
  const { currencyList: currencyTable, error, loading } = useSortedCurrencyData();

  if (error) return <Error />
  if (loading) return <Loading />
  return (
    <>
      <Converter currencyList={currencyTable!.rates} />
      <p>Data ostatniej aktualizacji: {currencyTable!.effectiveDate}</p>
    </>
  )
}