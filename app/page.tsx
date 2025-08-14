"use client";

import { useAtomValue } from "jotai";
import { countAtom } from "@/config/atoms";

import Counter from "@/components/counter";
import { Todos } from "@/components/todos";

export default function Home() {
  const count = useAtomValue(countAtom);

  return (
    <main className="container mx-auto flex h-screen flex-col items-center justify-center bg-slate-200">
      <div className="grid grid-cols-2 gap-2">
        <Counter />
        <Todos />
      </div>

      <div className="my-2 bg-violet-200 px-2">
        <p>Home Page Counter : {count}</p>
      </div>
    </main>
  );
}
