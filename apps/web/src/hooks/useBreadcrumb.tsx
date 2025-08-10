import { useEffect } from "react";
import { create } from "zustand/react";
import type {
  ToOptions,
  SearchParamOptions,
  PathParamOptions,
  AnyRouter,
  RegisteredRouter,
  ToPathOption,
} from "@tanstack/react-router";

interface BreadcrumbState {
  stack: BreadcrumbItem[];
  push: (item: BreadcrumbItem) => void;
  pop: () => void;
}

type BreadcrumbItem<
  TRouter extends AnyRouter = RegisteredRouter,
  TFrom extends string = string,
  TTo extends ToOptions["to"] = "."
> = SearchParamOptions<TRouter, TFrom, TTo> &
  PathParamOptions<TRouter, TFrom, TTo> & {
    title: string;
    to: ToPathOption<TRouter, TFrom, TTo> & {};
  };

const useBreadcrumbStore = create<BreadcrumbState>()((set) => ({
  stack: [],
  push: (path) => set((state) => ({ stack: [...state.stack, path] })),
  pop: () => set((state) => ({ stack: state.stack.slice(0, -1) })),
}));

const getStack = (state: BreadcrumbState) => state.stack;
const getPush = (state: BreadcrumbState) => state.push;
const getPop = (state: BreadcrumbState) => state.pop;

export function useBreadcrumbState() {
  return useBreadcrumbStore(getStack);
}

export function useBreadcrumbsManager<TTo extends ToOptions["to"]>(
  item: BreadcrumbItem<RegisteredRouter, string, TTo>
) {
  const push = useBreadcrumbStore(getPush);
  const pop = useBreadcrumbStore(getPop);

  useEffect(() => {
    console.log("pushing", item);
    push(item);

    return () => {
      console.log("popping", item);
      pop();
    };
  });
}
