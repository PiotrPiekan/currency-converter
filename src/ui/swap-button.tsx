import SwapIcon from "@ant-design/icons/SwapOutlined";
import { Button } from "@nextui-org/react";

export default function SwapButton({onClick}:Readonly<{onClick:Function}>) {
  const handlePress = () => {onClick()}

  return (
    <Button size="lg" className="text-3xl" onPress={handlePress}>
      <SwapIcon className="max-md:rotate-90 transition-transform"/>
    </Button>
  )
}