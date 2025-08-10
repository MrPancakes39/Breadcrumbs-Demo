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

// ============================================================================
// Types

interface BreadcrumbState {
  list: BreadcrumbItem[];
  add: (item: BreadcrumbItem) => void;
  remove: (to: BreadcrumbItem) => void;
  update: (item: BreadcrumbItem) => void;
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

// ============================================================================
// Utils

const regex = /\/+$/;

function sanitizePathname(pathname: string) {
  if (pathname.endsWith("/")) {
    return pathname.replace(regex, "");
  }
  return pathname;
}

function pathCmp(a: string, b: string) {
  const x = sanitizePathname(a);
  const y = sanitizePathname(b);

  if (x < y) return -1;
  if (x > y) return 1;
  return 0;
}

function insertSorted(list: BreadcrumbItem[], item: BreadcrumbItem) {
  // Find the correct insertion position using binary search
  let left = 0;
  let right = list.length;

  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (pathCmp(list[mid].to, item.to) < 0) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }

  // Insert the new value at the found position
  list.splice(left, 0, item);
  return list;
}

// ============================================================================

const useBreadcrumbStore = create<BreadcrumbState>()((set) => ({
  list: [],
  add: (item) =>
    set((state) => {
      const itemExists =
        state.list.find((i) => pathCmp(i.to, item.to) === 0) !== undefined;
      if (itemExists) return state;
      return {
        list: [...insertSorted(state.list, item)],
      };
    }),
  remove: (item) =>
    set((state) => {
      return {
        list: state.list.filter((i) => pathCmp(i.to, item.to) !== 0),
      };
    }),
  update: (item) =>
    set((state) => {
      return {
        list: state.list.map((i) => {
          if (pathCmp(i.to, item.to) === 0) {
            return item;
          }
          return i;
        }),
      };
    }),
}));

const getList = (state: BreadcrumbState) => state.list;
const getAdd = (state: BreadcrumbState) => state.add;
const getRemove = (state: BreadcrumbState) => state.remove;
const getUpdate = (state: BreadcrumbState) => state.update;

export function useBreadcrumbState() {
  return useBreadcrumbStore(getList);
}

type ManagerOptions<TTo extends NonNullable<ToOptions["to"]>> = BreadcrumbItem<
  RegisteredRouter,
  string,
  TTo
> & {
  /**
   * The type of operation to perform on the breadcrumb list.
   *
   * - "set": Adds & Removes the item to the list.
   * - "update": Updates the item in the list without insertion or removal.
   *
   * @default "set"
   */
  operation?: "set" | "update";
};

export function useBreadcrumbsManager<TTo extends NonNullable<ToOptions["to"]>>(
  options: ManagerOptions<TTo>
) {
  const add = useBreadcrumbStore(getAdd);
  const remove = useBreadcrumbStore(getRemove);
  const update = useBreadcrumbStore(getUpdate);

  const { operation = "set", ...item } = options;

  useEffect(() => {
    if (operation === "set") {
      add(item);
    } else {
      update(item);
    }

    return () => {
      if (operation === "set") {
        remove(item);
      }
    };
  });
}
