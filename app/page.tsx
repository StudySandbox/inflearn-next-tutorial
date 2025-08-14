"use client";

import { useAtomValue } from "jotai";
import { countAtom } from "@/config/atoms";

import Counter from "@/components/counter";

export default function Home() {
  const count = useAtomValue(countAtom);

  return (
    <div className="container mx-auto flex h-screen flex-col items-center justify-center bg-slate-200">
      <p>Home Page Counter : {count}</p>
      <Counter />
    </div>
  );
}
