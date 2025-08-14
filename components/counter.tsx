"use client";

import { useAtom } from "jotai";
import { countAtom } from "@/config/atoms";

export default function Counter() {
  const [count, setCount] = useAtom(countAtom);

  return (
    <div className="grid justify-center rounded-lg bg-amber-300 p-10">
      <p className="text-xl font-semibold">Count: {count}</p>
      <button
        className="my-4 cursor-pointer rounded-xl bg-rose-400 p-2 text-white hover:bg-rose-500/50"
        onClick={() => setCount((prev) => prev + 1)}
      >
        Count up
      </button>
    </div>
  );
}
