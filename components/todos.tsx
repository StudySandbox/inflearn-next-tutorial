"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { createTodo, getTodos } from "@/actions/todo-actions";

export const Todos = () => {
  const queryClient = useQueryClient();
  const [todoInput, setTodoInput] = useState("");

  // Todo 리스트 불러오기
  const todosQuery = useQuery({
    queryKey: ["todos"],
    queryFn: () => getTodos(),
  });

  // Todo 만들기
  const createTodoMutation = useMutation({
    mutationFn: async () => {
      if (todoInput === "") throw new Error("TODO를 입력해주세요");
      return createTodo(todoInput);
    },
    onSuccess: (TODOS) => {
      console.log("Success", TODOS);
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: (error: Error) => {
      alert(error.message);
    },
  });

  return (
    <div className="my-4 rounded-lg bg-teal-500 p-8">
      <h1 className="text-lg font-bold">TODOS</h1>

      {/* TODOS를 생성하는 부분 */}
      <div className="grid gap-2">
        <input
          type="text"
          placeholder="Enter Todo"
          value={todoInput}
          onChange={(event) => setTodoInput(event.target.value)}
          className="rounded-lg border px-2"
        />
        <button
          className="cursor-pointer rounded-lg bg-amber-300/80 ring-1 hover:bg-amber-300"
          onClick={() => createTodoMutation.mutate()}
        >
          {createTodoMutation.isPending ? "생성중..." : "투두 생성"}
        </button>
      </div>

      {/* TODOS를 보여주는 부분 */}
      <div className="my-2">
        {todosQuery.isLoading && <p>Loading...</p>}
        {todosQuery.data &&
          todosQuery.data.map((todo, index) => <p key={index}>- {todo}</p>)}
      </div>
    </div>
  );
};
