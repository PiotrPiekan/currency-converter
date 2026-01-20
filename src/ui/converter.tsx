'use client'

import MoneyInput from './money-input'
import SwapButton from './swap-button'
import type { CurrencyData } from '@/lib/definitions'
import { getCurrency, convertCurrency } from '@/lib/utils'
import { useState } from 'react'

export default function Converter({currencyList}:{currencyList:CurrencyData[]}) {
  const [amountFrom, setAmountFrom] = useState<number>(1.00);
  const [curFrom, setCurFrom] = useState<CurrencyData>(getCurrency(currencyList, "USD"));
  const [curTo, setCurTo] = useState<CurrencyData>(getCurrency(currencyList, "PLN"));

  const amountTo = convertCurrency(amountFrom, curFrom.mid, curTo.mid)
  const swap = () => {
    setAmountFrom(amountTo)
    setCurFrom(curTo)
    setCurTo(curFrom)
  }

  return (
    <div className="flex flex-col md:flex-row items-center gap-8">
      <MoneyInput
        isOutput={false}
        currencyList={currencyList}
        amount={amountFrom.toPrecision(3).toString()}
        setAmount={setAmountFrom}
        currency={curFrom}
        setCurrency={setCurFrom}
      />
      <SwapButton onClick={swap}/>
      <MoneyInput
        isOutput={true}
        currencyList={currencyList}
        amount={amountTo.toPrecision(3).toString()}
        currency={curTo!}
        setCurrency={setCurTo}
      />
    </div>
  )
}