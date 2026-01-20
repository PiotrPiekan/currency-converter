import {Input, Select, SelectItem} from "@nextui-org/react";
import {CurrencyData} from "@/lib/definitions"
import { Dispatch, SetStateAction } from "react"
import { getCurrency } from "@/lib/utils";

export default function MoneyInput({
  isOutput,
  currencyList,
  amount,
  setAmount,
  currency,
  setCurrency
}:{
  isOutput: boolean;
  currencyList: CurrencyData[];
  amount: string;
  setAmount?: Dispatch<SetStateAction<number>>
  currency: CurrencyData;
  setCurrency: Dispatch<SetStateAction<CurrencyData>>
}) {
  const handleCurrencyChange = (e:any) => {
    if (e.target.value == "")
      e.target.value = currency.code
    else
      setCurrency(getCurrency(currencyList, e.target.value))
  }
  
  return (
    <Input
      isReadOnly={isOutput}
      label={isOutput ? "Kwota docelowa:" : "Kwota źródłowa:"}
      labelPlacement="outside"
      type="number"
      value={amount}
      onChange={setAmount ? (e) => setAmount(Number(e.target.value)) : () => {}}
      placeholder="0.00"
      size="lg"
      className="max-w-80"
      classNames={{
        inputWrapper: [
          "pr-0",
          isOutput ? "bg-default-50" : null,
          isOutput ? "data-[hover=true]:bg-default-50" : null,
          isOutput ? "group-data-[focus=true]:bg-default-50" : null
        ],
        input: [
          "text-2xl",
        ]
      }}
      endContent={
          <Select
            selectedKeys={[currency.code]}
            onChange={handleCurrencyChange}
            aria-label={isOutput ? "Waluta docelowa" : "Waluta źródłowa"}
            size="sm"
            className="max-w-24"
            classNames={{
              trigger: [
                "rounded-large",
                "bg-transparent",
                //isOutput ? "group-data-[focus=true]:bg-default-50" : null,
                "group/select"
              ],
              innerWrapper: [
                "group-data-[has-label=true]:pt-0"
              ],
              value: [
                "text-xl",
                "group-hover/select:scale-125",
                "transition-all",
                "text-center"
              ]
            }}
            popoverProps={{
              classNames: {
                base: [
                  "w-80 float-right"
                ]
              }
            }}
          >
            {currencyList.map(c => (
              <SelectItem
                key={c.code}
                value={c.code}
                startContent={
                  `${c.currency} -`
                }
              >
                {c.code}
              </SelectItem>
            ))}
          </Select>
      }
    />
  )
}