import { cn } from "./clsx";

/**
 * Fades + lifts an element in once `active` flips on, after `delay` ms.
 * Spread the result onto an element: <p {...appear(inView, 200, "text-sm")} />
 */
export function appear(active: boolean, delay = 0, extra?: string) {
  return {
    style: active ? { transitionDelay: `${delay}ms` } : undefined,
    className: cn(
      "transition-[opacity,translate] duration-500 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none",
      active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
      extra,
    ),
  };
}