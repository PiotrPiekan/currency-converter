'use client'

import ConverterWrapper from "@/ui/converterWrapper"

export default function Home() {
  return (
    <main className="flex flex-col items-center gap-8 p-16">
      <h1 className="text-4xl md:text-6xl transition-all font-light">Konwerter walut</h1>
      <ConverterWrapper/>
    </main>
  );
}
