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
  list: BreadcrumbItem[];
  add: (item: BreadcrumbItem) => void;
  remove: (to: BreadcrumbItem) => void;
}

type BreadcrumbItem<
  TRouter extends AnyRouter = RegisteredRouter,
  TFrom extends string = string,
  TTo extends ToOptions["to"] = "/"
> = SearchParamOptions<TRouter, TFrom, TTo> &
  PathParamOptions<TRouter, TFrom, TTo> & {
    title: string;
    to: ToPathOption<TRouter, TFrom, TTo> & {};
  };

function insertSorted(list: BreadcrumbItem[], item: BreadcrumbItem) {
  // Find the correct insertion position using binary search
  let left = 0;
  let right = list.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (list[mid].to < item.to) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  // Insert the new value at the found position
  list.splice(left, 0, item);
  return list;
}

const useBreadcrumbStore = create<BreadcrumbState>()((set) => ({
  list: [],
  add: (item) =>
    set((state) => {
      const itemExists = state.list.find((i) => i.to === item.to) !== undefined;
      if (itemExists) return state;
      return {
        list: [...insertSorted(state.list, item)],
      };
    }),
  remove: (item) =>
    set((state) => {
      return {
        list: state.list.filter((i) => i.to !== item.to),
      };
    }),
}));

const getList = (state: BreadcrumbState) => state.list;
const getAdd = (state: BreadcrumbState) => state.add;
const getRemove = (state: BreadcrumbState) => state.remove;

export function useBreadcrumbState() {
  return useBreadcrumbStore(getList);
}

export function useBreadcrumbsManager<TTo extends NonNullable<ToOptions["to"]>>(
  item: BreadcrumbItem<RegisteredRouter, string, TTo>
) {
  const add = useBreadcrumbStore(getAdd);
  const remove = useBreadcrumbStore(getRemove);

  useEffect(() => {
    add(item);

    return () => {
      remove(item);
    };
  });
}
